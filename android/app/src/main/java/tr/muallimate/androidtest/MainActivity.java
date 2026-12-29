package tr.muallimate.androidtest;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.print.PrintManager;
import android.content.Context;
import android.util.Base64;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.JsResult;
import android.webkit.JsPromptResult;
import android.widget.EditText;
import org.json.JSONObject;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.ServiceWorkerController;
import android.webkit.ServiceWorkerClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.widget.FrameLayout;
import android.widget.Toast;
import androidx.webkit.WebViewAssetLoader;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

public class MainActivity extends Activity {
    private static final String HOME = "https://appassets.androidplatform.net/assets/android-boot.html";
    private static final int CHOOSE_FILE = 101;
    private static final int SAVE_FILE = 102;
    private static final int MAX_FILE_BYTES = 30 * 1024 * 1024;
    private WebView webView;
    private FileUploadController fileUploads;
    private byte[] pendingDownload;
    private String pendingRequest;
    private boolean exitDialogVisible;
    private final ExecutorService fileWriter=Executors.newSingleThreadExecutor();
    private WebViewAssetLoader assetLoader;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        fileUploads = new FileUploadController(this);
        getWindow().setStatusBarColor(android.graphics.Color.rgb(6,58,53));
        getWindow().setNavigationBarColor(android.graphics.Color.rgb(6,58,53));
        FrameLayout frame = new FrameLayout(this);
        frame.setBackgroundColor(android.graphics.Color.rgb(6,58,53));
        webView = new WebView(this);
        frame.addView(webView, new FrameLayout.LayoutParams(-1,-1));
        setContentView(frame);
        if (Build.VERSION.SDK_INT >= 35) {
            frame.setOnApplyWindowInsetsListener((v,insets) -> {
                android.graphics.Insets bars = insets.getInsets(
                  WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                frame.setPadding(bars.left,bars.top,bars.right,bars.bottom);
                return insets;
            });
        }
        assetLoader = new WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
            .build();
        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true); // Android's selected photo/document URIs
        s.setAllowFileAccessFromFileURLs(false);
        s.setAllowUniversalAccessFromFileURLs(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setSupportZoom(false);
        s.setJavaScriptCanOpenWindowsAutomatically(false);
        s.setSupportMultipleWindows(false);
        webView.addJavascriptInterface(new AndroidFiles(), "MualliMateAndroidNative");
        // Keep legacy service-worker fetches on the local asset origin during migration.
        if (Build.VERSION.SDK_INT >= 24) {
            ServiceWorkerController.getInstance().getServiceWorkerWebSettings().setBlockNetworkLoads(true);
            ServiceWorkerController.getInstance().getServiceWorkerWebSettings().setAllowFileAccess(false);
            ServiceWorkerController.getInstance().setServiceWorkerClient(new ServiceWorkerClient() {
                @Override public WebResourceResponse shouldInterceptRequest(WebResourceRequest req) {
                    return assetLoader.shouldInterceptRequest(req.getUrl());
                }
            });
        }
        webView.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                return assetLoader.shouldInterceptRequest(req.getUrl());
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                return !("https".equals(u.getScheme()) &&
                    "appassets.androidplatform.net".equals(u.getHost()) &&
                    u.getPath() != null && u.getPath().startsWith("/assets/"));
            }
        });
        webView.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onJsAlert(WebView view,String url,String message,JsResult result){
                new AlertDialog.Builder(MainActivity.this).setTitle("MualliMate+").setMessage(message)
                    .setPositiveButton("Tamam",(d,w)->result.confirm()).setOnCancelListener(d->result.cancel()).show();
                return true;
            }
            @Override public boolean onJsConfirm(WebView view,String url,String message,JsResult result){
                new AlertDialog.Builder(MainActivity.this).setTitle("MualliMate+").setMessage(message)
                    .setPositiveButton("Evet",(d,w)->result.confirm()).setNegativeButton("Vazgeç",(d,w)->result.cancel())
                    .setOnCancelListener(d->result.cancel()).show();return true;
            }
            @Override public boolean onJsPrompt(WebView view,String url,String message,String initial,JsPromptResult result){
                EditText field=new EditText(MainActivity.this);field.setText(initial==null?"":initial);field.setSingleLine(true);
                new AlertDialog.Builder(MainActivity.this).setTitle("MualliMate+").setMessage(message).setView(field)
                    .setPositiveButton("Tamam",(d,w)->result.confirm(field.getText().toString()))
                    .setNegativeButton("Vazgeç",(d,w)->result.cancel()).setOnCancelListener(d->result.cancel()).show();return true;
            }
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> callback, FileChooserParams params) {
                return fileUploads.show(callback, params);
            }
        });
        webView.loadUrl(HOME);
    }

    private class AndroidFiles {
        @JavascriptInterface public void saveFile(String requestId, String filename, String mime, String dataUrl) {
            // No JS-origin checks are possible in addJavascriptInterface; only trusted packaged
            // HTTPS assets can be navigated to by WebViewClient, and the APK has no INTERNET permission.
            if(dataUrl==null || filename==null || mime==null || requestId==null){
                saveComplete(requestId,"failed","Dosya bilgisi eksik.");return;
            }
            if(dataUrl.length() > ((long)MAX_FILE_BYTES*4/3)+2048){
                saveComplete(requestId,"failed","30 MB dosya sınırı aşıldı.");return;
            }
            final int comma = dataUrl.indexOf(',');
            if (comma < 0 || !dataUrl.substring(0,comma).contains("base64")) {
                saveComplete(requestId,"failed","Dosya biçimi geçersiz."); return;
            }
            try {
                byte[] bytes = Base64.decode(dataUrl.substring(comma+1),Base64.DEFAULT);
                if(bytes.length > MAX_FILE_BYTES) throw new IllegalArgumentException("30 MB sınırını aştı");
                String safe = filename.replaceAll("[\\/\n\r]", "_");
                if(safe.isEmpty()) safe="MualliMate_dosya";
                final String outName=safe;
                final String outMime=mime.contains("/") ? mime : "application/octet-stream";
                runOnUiThread(() -> {
                    if(pendingDownload!=null) {saveComplete(requestId,"failed","Önce önceki kaydı tamamlayın.");return;}
                    pendingDownload=bytes;pendingRequest=requestId;
                    Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                    i.addCategory(Intent.CATEGORY_OPENABLE);
                    i.setType(outMime);
                    i.putExtra(Intent.EXTRA_TITLE,outName);
                    try {startActivityForResult(i,SAVE_FILE);}
                    catch(ActivityNotFoundException ex){pendingDownload=null;pendingRequest=null;saveComplete(requestId,"failed","Kayıt konumu seçici bulunamadı.");}
                });
            } catch(Exception e) {
                saveComplete(requestId,"failed","Kaydetme hatası: "+e.getMessage());
            }
        }
        @JavascriptInterface public void printPage() {
            runOnUiThread(() -> {
                PrintManager mgr=(PrintManager)getSystemService(Context.PRINT_SERVICE);
                if(mgr!=null) mgr.print("MualliMate",webView.createPrintDocumentAdapter("MualliMate"),null);
            });
        }
    }

    @Override protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode,resultCode,data);
        if(requestCode == CHOOSE_FILE) {
            fileUploads.onActivityResult(resultCode, data);
        } else if(requestCode == SAVE_FILE){
            byte[] bytes=pendingDownload;String request=pendingRequest;pendingDownload=null;pendingRequest=null;
            if(resultCode==RESULT_OK && data!=null && data.getData()!=null && bytes!=null){
                final Uri destination=data.getData();
                fileWriter.execute(()->{
                    try(OutputStream out=getContentResolver().openOutputStream(destination,"wt")){
                        if(out==null)throw new java.io.IOException("Dosya akışı açılamadı");out.write(bytes);out.flush();
                    }catch(Exception error){saveComplete(request,"failed","Dosya kaydı başarısız: "+error.getMessage());return;}
                    saveComplete(request,"saved","");
                });
            }else saveComplete(request,"cancelled","");
        }
    }

    private void saveComplete(String request,String status,String message){
        runOnUiThread(()->{
            if(isFinishing() || isDestroyed() || webView==null)return;
            String js="window.mmAndroidSaveComplete && window.mmAndroidSaveComplete("+
                JSONObject.quote(request==null?"":request)+","+JSONObject.quote(status)+","+JSONObject.quote(message)+");";
            webView.evaluateJavascript(js,null);
            if("saved".equals(status))Toast.makeText(this,"Dosya kaydedildi",Toast.LENGTH_SHORT).show();
        });
    }

    @Override public void onBackPressed(){
        if(webView==null){confirmExit();return;}
        webView.evaluateJavascript("window.mmAndroidHandleBack ? window.mmAndroidHandleBack() : false",handled->{
            if(!"true".equals(handled))confirmExit();
        });
    }
    private void confirmExit(){
        if(exitDialogVisible || isFinishing())return;exitDialogVisible=true;
        new AlertDialog.Builder(this).setTitle("MualliMate+")
            .setMessage("Uygulamadan çıkılsın mı?")
            .setNegativeButton("Vazgeç",(d,w)->{})
            .setPositiveButton("Çık",(d,w)->finish())
            .setOnDismissListener(d->exitDialogVisible=false).show();
    }
    @Override protected void onDestroy(){
        if(fileUploads!=null)fileUploads.close();
        if(webView!=null){webView.removeJavascriptInterface("MualliMateAndroidNative");webView.destroy();}
        fileWriter.shutdown();
        super.onDestroy();
    }
}
