import { createClient } from '@/utils/supabase/client';
import { Input } from '@chakra-ui/react';

export default function FileUpload({
  appendFile
}: {
  appendFile: (publicFileUrl: string) => void;
}) {
  const supabase = createClient();

  async function uploadFile() {
    const fileInput = document.getElementById('fileInput') as HTMLInputElement;
    const file = fileInput.files?.[0];

    if (file) {
      const filenameComponents = file.name.split('.');
      const storedFilename = `${filenameComponents[0]}-${self.crypto.randomUUID()}.${filenameComponents[1]}`;
      const { data, error } = await supabase.storage
        .from('preview-images')
        .upload(storedFilename, file);
      console.log(data);
      if (!error) {
        const supabaseFilenameResponse = await supabase.storage
          .from('preview-images')
          .getPublicUrl(storedFilename);
        if (!error) {
          appendFile(supabaseFilenameResponse.data.publicUrl);
        }
      }
    }
  }

  return (
    <Input
      accept="image/png, image/jpg"
      display="none"
      id="fileInput"
      onChange={uploadFile}
      type="file"
    />
  );
}
