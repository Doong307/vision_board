import { cn } from "cn"
import { Loader } from "../icons"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <Loader data-slot="spinner" role="status" aria-hidden={false} aria-label="Đang tải" className={cn("size-4 animate-spin", className)} {...props} />
  )
}

export { Spinner }
