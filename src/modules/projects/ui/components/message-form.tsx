import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod'
import TextareaAutosize from 'react-textarea-autosize'
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { ArrowUpIcon, Loader2Icon } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { useTRPC } from "@/trpc/client";
import { Button } from "@/components/ui/button";
import { Form, FormField } from "@/components/ui/form";
import GlassSurface from "@/components/ui/glass";

interface Props {
    projectId: string;
}

const formSchema = z.object({
    value: z.string()
        .min(1, { message: "Value is required" })
        .max(10000, { message: "Value is too long" })
})

export const MessageForm = ({ projectId }: Props) => {
    
    const trpc = useTRPC()
    const queryClient = useQueryClient()
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            value: ""
        },
    })

    const createMessage = useMutation(trpc.messages.create.mutationOptions({
        onSuccess: () => {
            form.reset()
            queryClient.invalidateQueries(
                trpc.messages.getMany.queryOptions({ projectId })
            )
        },
        onError: (err) => {
            toast.error(err.message)
        }
    }))

    const [isFocused, setIsFocused] = useState(false)
    const showUsage = false
    const isPending = createMessage.isPending;
    const isButtonDisabled = isPending || !form.formState.isValid;

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        await createMessage.mutateAsync({
            value: values.value,
            projectId,
        })
    }

    return (
        <>
        <Form {...form}>
                <GlassSurface
                width="auto"
                borderRadius={30}
                borderWidth={0.1}
                brightness={45}
                opacity={1}
                blur={128}
                backgroundOpacity={0}
                saturation={1.62}
            >
                <form 
                    onSubmit={form.handleSubmit(onSubmit)}
                    className={cn(
                        "relative w-full p-4 pt-1 rounded-xl transition-all flex items-end gap-x-2",
                        isFocused && "shadow-xs",
                        showUsage && "rounded-t-none",
                        
                    )}
                >
                    <FormField
                        control={form.control}
                        name="value"
                        render={({ field }) => (
                            <TextareaAutosize
                                {...field}
                                disabled={isPending}
                                onFocus={() => setIsFocused(true)}
                                onBlur={() => setIsFocused(false)}
                                minRows={2}
                                maxRows={8}
                                className="flex-1 pt-4 resize-none bg-none outline-none bg-transparent"
                                placeholder="What would you like to build?"
                                onKeyDown={(e) => {
                                    if(e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                                        e.preventDefault()
                                        form.handleSubmit(onSubmit)(e)
                                    }
                                }}
                            />
                        )}
                    />
                </form>
                <Button
                disabled={isButtonDisabled}
                className={cn(
                "size-8 rounded-full",
                isButtonDisabled && "bg-muted-foreground border"
            )}>
                {isPending ? (
                    <Loader2Icon className="size-4 animate-spin" />
                    ):
                    (             
                        <ArrowUpIcon />
                    )}
            </Button>
            </GlassSurface>
            
        </Form>
        </>
    )
}