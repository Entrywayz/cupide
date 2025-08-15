import * as React from "react"
import { cn } from "@/lib/utils"
import GlassSurface from "./glass"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <GlassSurface
    borderRadius={30}
    borderWidth={0.1}
    brightness={45}
    opacity={0.85}
    blur={128}
    backgroundOpacity={0.1}
    saturation={1.2}
    className="w-full h-9"
  >
    <input
      type={type}
      data-slot="input"
      className={cn(
        // Основные стили
        "w-full h-full bg-transparent border-0 outline-none",
        // Типографика с красивым шрифтом
        "font-sans text-sm font-medium tracking-wide",
        // Цвета и placeholder
        "text-foreground/90 placeholder:text-muted-foreground/70",
        // Padding и отступы
        "px-3 py-2",
        // Selection стили
        "selection:bg-primary/30 selection:text-primary-foreground",
        // File input стили  
        "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground/80",
        // Disabled состояние
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        // Focus стили убираем так как glass surface будет их обрабатывать
        "focus:outline-none",
        className
      )}
      {...props}
    />
  </GlassSurface>
  )
}

export { Input }
