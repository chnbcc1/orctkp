package tr.muallimate.androidtest;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.provider.MediaStore;
import android.provider.OpenableColumns;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import androidx.core.content.FileProvider;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.Locale;
import java.util.UUID;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/** Owns one WebView chooser callback through camera, document selection and copying. */
final class FileUploadController {
    private static final int REQUEST = 101;
    private static final long MAX_BYTES = 30L * 1024 * 1024;
    private final Activity activity;
    private final ExecutorService reader = Executors.newSingleThreadExecutor();
    private ValueCallback<Uri[]> pending;
    private File cameraFile;
    private Uri cameraUri;
    private boolean takingPhoto;
    private boolean multiple;
    private final ArrayList<Uri> captures = new ArrayList<>();
    private final ArrayList<File> captureFiles = new ArrayList<>();
    private static final int MAX_PHOTOS = 100;
    private String[] types;
    private long generation;

    FileUploadController(Activity activity) {
        this.activity = activity;
        File[] old = directory().listFiles();
        if (old != null) for (File file : old) {
            if (file.isFile() && System.currentTimeMillis() - file.lastModified() > 86400000L) file.delete();
        }
    }

    boolean show(ValueCallback<Uri[]> callback, WebChromeClient.FileChooserParams params) {
        finish(null);
        generation++;
        pending = callback;
        multiple = params.getMode() == WebChromeClient.FileChooserParams.MODE_OPEN_MULTIPLE;
        types = normalizedTypes(params.getAcceptTypes());
        boolean images = types.length > 0;
        for (String type : types) if (!type.startsWith("image/")) images = false;
        if (images && params.isCaptureEnabled()) { openCamera(); return true; }
        if (images) {
            new AlertDialog.Builder(activity).setTitle("Optik / Fotoğraf Seçimi")
                .setItems(new String[]{"Fotoğraf Arşivi", "Fotoğraf Çek", "Dosyaları Seç"}, (dialog, choice) -> {
                    if (choice == 0) openPhotos();
                    else if (choice == 1) openCamera();
                    else openDocuments();
                }).setOnCancelListener(dialog -> finish(null)).show();
        } else openDocuments();
        return true;
    }

    private static String[] normalizedTypes(String[] accepted) {
        LinkedHashSet<String> out = new LinkedHashSet<>();
        if (accepted != null) for (String part : accepted) {
            if (part == null) continue;
            for (String item : part.split(",")) {
                String type = item.trim().toLowerCase(Locale.ROOT);
                if (type.equals(".json")) type = "application/json";
                else if (type.equals(".pdf")) type = "application/pdf";
                else if (type.equals(".jpg") || type.equals(".jpeg")) type = "image/jpeg";
                else if (type.equals(".png")) type = "image/png";
                if (type.contains("/") && !type.equals("*/*")) out.add(type);
            }
        }
        return out.toArray(new String[0]);
    }

    private File directory() {
        File dir = new File(activity.getCacheDir(), "mm_uploads");
        if (!dir.exists() && !dir.mkdirs()) throw new IllegalStateException("Geçici dosya alanı açılamadı.");
        return dir;
    }

    private void openCamera() {
        try {
            cameraFile = File.createTempFile("Optik_", ".jpg", directory());
            cameraUri = FileProvider.getUriForFile(activity, activity.getPackageName()+".uploads", cameraFile);
            Intent intent = new Intent(MediaStore.ACTION_IMAGE_CAPTURE);
            intent.putExtra(MediaStore.EXTRA_OUTPUT, cameraUri);
            intent.setClipData(ClipData.newRawUri("Optik fotoğrafı", cameraUri));
            intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
            takingPhoto = true;
            activity.startActivityForResult(intent, REQUEST);
        } catch (ActivityNotFoundException error) {
            fail("Kamera uygulaması bulunamadı. Fotoğraf Arşivi veya Dosyaları Seç seçeneğini kullanın.");
        } catch (Exception error) { fail("Kamera açılamadı: "+error.getMessage()); }
    }

    private void openPhotos() {
        takingPhoto = false;
        if (Build.VERSION.SDK_INT >= 33) {
            Intent picker = new Intent(MediaStore.ACTION_PICK_IMAGES);
            picker.setType("image/*");
            if (multiple) picker.putExtra(MediaStore.EXTRA_PICK_IMAGES_MAX, MediaStore.getPickImagesMaxLimit());
            picker.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            try { activity.startActivityForResult(picker, REQUEST); return; }
            catch (ActivityNotFoundException unavailable) { /* Older or unavailable photo picker: image providers below. */ }
            catch (Exception error) { fail("Fotoğraf arşivi açılamadı: "+error.getMessage()); return; }
        }
        Intent gallery = new Intent(Intent.ACTION_GET_CONTENT);
        gallery.addCategory(Intent.CATEGORY_OPENABLE);
        gallery.setType("image/*");
        gallery.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, multiple);
        gallery.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        try { activity.startActivityForResult(Intent.createChooser(gallery,"Fotoğraf Arşivi"), REQUEST); }
        catch (ActivityNotFoundException unavailable) { openDocuments(); }
        catch (Exception error) { fail("Fotoğraf arşivi açılamadı: "+error.getMessage()); }
    }

    private void openDocuments() {
        takingPhoto = false;
        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType(types.length == 1 ? types[0] : "*/*");
        if (types.length > 1) intent.putExtra(Intent.EXTRA_MIME_TYPES, types);
        intent.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, multiple);
        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        try { activity.startActivityForResult(intent, REQUEST); }
        catch (ActivityNotFoundException error) {
            intent.setAction(Intent.ACTION_GET_CONTENT);
            try { activity.startActivityForResult(Intent.createChooser(intent,"Dosya Seç"),REQUEST); }
            catch (Exception fallback) { fail("Dosya seçici açılamadı: "+fallback.getMessage()); }
        } catch (Exception error) { fail("Dosya seçici açılamadı: "+error.getMessage()); }
    }

    void onActivityResult(int resultCode, Intent data) {
        if (pending == null) return;
        if (resultCode != Activity.RESULT_OK) {
            if (takingPhoto && !captures.isEmpty()) {
                if (cameraFile != null) cameraFile.delete();
                cameraFile = null; cameraUri = null; takingPhoto = false;
                offerNextPhoto();
            } else finish(null);
            return;
        }
        if (takingPhoto && multiple && cameraFile != null && cameraFile.length() > 0) {
            if (cameraFile.length() > MAX_BYTES) {
                cameraFile.delete(); cameraFile = null; cameraUri = null; takingPhoto = false;
                if (captures.isEmpty()) fail("Bir fotoğraf en fazla 30 MB olabilir.");
                else offerNextPhoto();
                return;
            }
            captures.add(cameraUri); captureFiles.add(cameraFile);
            cameraFile = null; cameraUri = null; takingPhoto = false;
            if (captures.size() >= MAX_PHOTOS) finish(captures.toArray(new Uri[0]));
            else offerNextPhoto();
            return;
        }
        final LinkedHashSet<Uri> selected = new LinkedHashSet<>();
        // Cameras usually write EXTRA_OUTPUT and return no Intent or data URI.
        if (takingPhoto && cameraFile != null && cameraFile.length() > 0) selected.add(cameraUri);
        if (data != null) {
            if (data.getClipData() != null) for (int i=0; i<data.getClipData().getItemCount(); i++) {
                Uri uri=data.getClipData().getItemAt(i).getUri(); if (uri != null) selected.add(uri);
            }
            if (data.getData() != null) selected.add(data.getData());
        }
        if (selected.isEmpty()) { fail("Fotoğraf uygulamaya dönmedi. Fotoğraf Arşivi veya Dosyaları Seç ile yeniden deneyin."); return; }
        final long request = generation;
        final Uri captured = cameraUri;
        final File capturedFile = cameraFile;
        final boolean allowMultiple = multiple;
        reader.execute(() -> {
            ArrayList<Uri> ready = new ArrayList<>(captures);
            ArrayList<File> staged = new ArrayList<>();
            try {
                for (Uri uri : selected) {
                    if (!allowMultiple && !ready.isEmpty()) break;
                    if (!"content".equals(uri.getScheme())) throw new java.io.IOException("Geçersiz dosya adresi.");
                    if (uri.equals(captured) && capturedFile != null && capturedFile.length() > 0) {
                        if (capturedFile.length() > MAX_BYTES) throw new java.io.IOException("Bir fotoğraf en fazla 30 MB olabilir.");
                        ready.add(uri); continue;
                    }
                    String name = "Dosya";
                    try (Cursor cursor=activity.getContentResolver().query(uri,new String[]{OpenableColumns.DISPLAY_NAME},null,null,null)) {
                        if (cursor != null && cursor.moveToFirst()) { int col=cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME); if(col>=0 && cursor.getString(col)!=null)name=cursor.getString(col); }
                    }
                    name=name.replaceAll("[^\\p{L}\\p{N}._-]","_");
                    if (name.length()>100) name=name.substring(name.length()-100);
                    File file=new File(directory(),UUID.randomUUID()+"_"+name);
                    staged.add(file);
                    try(InputStream input=activity.getContentResolver().openInputStream(uri);FileOutputStream output=new FileOutputStream(file)) {
                        if(input==null)throw new java.io.IOException("Seçilen dosya okunamadı.");
                        byte[] buffer=new byte[8192];long size=0;int count;
                        while((count=input.read(buffer))!=-1){size+=count;if(size>MAX_BYTES)throw new java.io.IOException("Bir dosya en fazla 30 MB olabilir.");output.write(buffer,0,count);}
                        if(size==0)throw new java.io.IOException("Seçilen dosya boş.");
                    }
                    ready.add(FileProvider.getUriForFile(activity,activity.getPackageName()+".uploads",file));
                }
                activity.runOnUiThread(() -> { if(request==generation && pending!=null) finish(ready.toArray(new Uri[0])); });
            } catch(Exception error) {
                for(File file:staged)file.delete();
                activity.runOnUiThread(() -> { if(request==generation && pending!=null)fail("Dosya içe aktarılamadı: "+error.getMessage()); });
            }
        });
    }

    private void offerNextPhoto() {
        if (pending == null || activity.isFinishing() || activity.isDestroyed()) { finish(null); return; }
        new AlertDialog.Builder(activity).setTitle("Seri optik çekimi")
            .setMessage(captures.size()+" fotoğraf eklendi. Sıradaki formun tamamı görüntüde görünsün.")
            .setPositiveButton("Sonraki fotoğrafı çek", (dialog, which) -> openCamera())
            .setNeutralButton("Bitti", (dialog, which) -> finish(captures.toArray(new Uri[0])))
            .setNegativeButton("Sonuncuyu sil", (dialog, which) -> {
                int i=captures.size()-1;
                if (i>=0) { captures.remove(i); captureFiles.remove(i).delete(); }
                if (captures.isEmpty()) openCamera(); else offerNextPhoto();
            })
            .setOnCancelListener(dialog -> finish(captures.toArray(new Uri[0]))).show();
    }

    private void finish(Uri[] result) {
        ValueCallback<Uri[]> callback=pending; pending=null;
        if(cameraFile!=null && (result==null || cameraFile.length()==0))cameraFile.delete();
        cameraFile=null;cameraUri=null;takingPhoto=false;
        if (result == null) for (File file : captureFiles) file.delete();
        captures.clear(); captureFiles.clear();
        if(callback!=null)callback.onReceiveValue(result);
    }
    private void fail(String message) {
        if (!captures.isEmpty()) finish(captures.toArray(new Uri[0])); else finish(null);
        if(!activity.isFinishing()&&!activity.isDestroyed())new AlertDialog.Builder(activity).setTitle("MualliMate+").setMessage(message).setPositiveButton("Tamam",null).show();
    }
    void close(){generation++;finish(null);reader.shutdownNow();}
}
