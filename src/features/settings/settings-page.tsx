import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/app-store";

const settingsSchema = z.object({
  workspaceName: z.string().trim().min(2, "名称至少需要 2 个字符").max(40, "名称不能超过 40 个字符"),
});

type SettingsValues = z.infer<typeof settingsSchema>;

export function SettingsPage() {
  const workspaceName = useAppStore((state) => state.workspaceName);
  const setWorkspaceName = useAppStore((state) => state.setWorkspaceName);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm<SettingsValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: { workspaceName },
  });

  function saveSettings(values: SettingsValues) {
    setWorkspaceName(values.workspaceName);
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-8 py-10">
      <header className="border-b border-border pb-6">
        <p className="text-sm font-medium text-primary">应用偏好</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-normal">设置</h1>
      </header>

      <form onSubmit={handleSubmit(saveSettings)} className="max-w-xl space-y-5">
        <div className="space-y-2">
          <label htmlFor="workspaceName" className="text-sm font-medium">工作区名称</label>
          <input
            id="workspaceName"
            {...register("workspaceName")}
            aria-invalid={Boolean(errors.workspaceName)}
            aria-describedby={errors.workspaceName ? "workspaceName-error" : undefined}
            className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm outline-none transition-shadow placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          />
          {errors.workspaceName && (
            <p id="workspaceName-error" role="alert" className="text-sm text-destructive">
              {errors.workspaceName.message}
            </p>
          )}
        </div>
        <div className="flex items-center gap-3">
          <Button type="submit">保存设置</Button>
          {isSubmitSuccessful && <p role="status" className="text-sm text-muted-foreground">设置已保存到当前会话状态</p>}
        </div>
      </form>
    </div>
  );
}
