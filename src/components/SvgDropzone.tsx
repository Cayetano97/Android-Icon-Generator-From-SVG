import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Upload } from "lucide-react";
import { useLocale } from "@/hooks/use-locale";

interface SvgDropzoneProps {
  onFileLoad: (dataUrl: string, fileName: string) => void;
}

export default function SvgDropzone({ onFileLoad }: SvgDropzoneProps) {
  const [dragging, setDragging] = useState(false);
  const { t } = useLocale();

  const handleFile = useCallback(
    (file: File) => {
      if (!file.name.endsWith(".svg")) return;
      const reader = new FileReader();
      reader.onload = () => onFileLoad(reader.result as string, file.name);
      reader.readAsDataURL(file);
    },
    [onFileLoad],
  );

  return (
    <motion.label
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.2 }}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) handleFile(file);
      }}
      className={`flex cursor-pointer flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed p-12 transition-[border-color,background-color] ${
        dragging
          ? "border-primary bg-primary/5 glow"
          : "border-border hover:border-primary/50"
      }`}
    >
      <Upload className="h-10 w-10 text-muted-foreground" />
      <div className="text-center">
        <p className="font-heading text-lg text-foreground">
          {t("dropzone.title")}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {t("dropzone.subtitle")}
        </p>
      </div>
      <input
        type="file"
        accept=".svg"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
    </motion.label>
  );
}
