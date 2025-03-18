"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";

const Dialog = DialogPrimitive.Root;

const DialogTrigger = DialogPrimitive.Trigger;

const DialogPortal = DialogPrimitive.Portal;

const DialogClose = DialogPrimitive.Close;

const DialogOverlay = React.forwardRef<
	React.ElementRef<typeof DialogPrimitive.Overlay>,
	React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
	<DialogPrimitive.Overlay
		ref={ref}
		className={cn(
			"fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
			className,
		)}
		{...props}
	/>
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

interface IDialogContent
	extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
	closeButton?: boolean;
	overlayHidden?: boolean;
}

const DialogContent = React.forwardRef<
	React.ElementRef<typeof DialogPrimitive.Content>,
	IDialogContent
>(
	(
		{
			className,
			closeButton = false,
			children,
			overlayHidden = false,
			...props
		},
		ref,
	) => (
		<DialogPortal>
			<DialogOverlay className={cn(overlayHidden ? "hidden" : "")} />
			<DialogPrimitive.Content
				ref={ref}
				className={cn(
					"fixed left-1/2 z-50 grid h-[396px] w-full max-w-lg -translate-x-1/2 transform bg-background shadow-lg duration-200 sm:h-fit",
					// Bottom on mobile, centered on desktop
					overlayHidden ? "p-0" : "",
					"bottom-0 sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:transform sm:rounded-lg",
					className,
				)}
				{...props}
			>
				{children}
				{!closeButton ? null : (
					<DialogPrimitive.Close className='absolute right-2 top-2 flex size-9 items-center justify-center rounded-full transition-opacity focus:outline-none disabled:pointer-events-none md:right-4 md:top-4 md:size-8 focus:md:ring-2 focus:md:ring-offset-2 lg:right-4 lg:top-4 lg:size-10 hover:lg:bg-black/20'>
						<X
							className='size-6 md:size-6 lg:size-7'
							color='rgba(255, 255, 255, 1)'
						/>
						<span className='sr-only'>Close</span>
					</DialogPrimitive.Close>
				)}
			</DialogPrimitive.Content>
		</DialogPortal>
	),
);
DialogContent.displayName = DialogPrimitive.Content.displayName;

const DialogHeader = ({
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement> & { closeButton?: boolean }) => (
	<div
		className={cn("flex gap-y-1 text-center sm:text-left", className)}
		{...props}
	/>
);
DialogHeader.displayName = "DialogHeader";

const DialogFooter = ({
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
			className,
		)}
		{...props}
	/>
);
DialogFooter.displayName = "DialogFooter";

const DialogTitle = React.forwardRef<
	React.ElementRef<typeof DialogPrimitive.Title>,
	React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
	<DialogPrimitive.Title
		ref={ref}
		className={cn(
			"text-lg font-semibold leading-none tracking-tight",
			className,
		)}
		{...props}
	/>
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

const DialogDescription = React.forwardRef<
	React.ElementRef<typeof DialogPrimitive.Description>,
	React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
	<DialogPrimitive.Description
		ref={ref}
		className={cn("mb-0 text-sm text-muted-foreground sm:mb-3", className)}
		{...props}
	/>
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;

export interface DialogComponentProps {
	isDialogOpen?: boolean;
	showBorder?: boolean;
	title?: string;
	description?: string | React.ReactNode;
	contentClassName?: string;
	titleClassName?: string;
	children: React.ReactNode;
	footer?: React.ReactNode;
	trigger?: React.ReactNode;
	closeButton?: boolean;
	closeButtonClass?: string;
	onOpenChange?: (open: boolean) => void;
}
const DialogComponent = ({
	title,
	footer,
	children,
	description,
	onOpenChange,
	isDialogOpen,
	trigger,
	contentClassName,
	titleClassName,
	closeButton,
	closeButtonClass,
	showBorder,
}: DialogComponentProps) => {
	return (
		<Dialog onOpenChange={onOpenChange} open={isDialogOpen}>
			{Boolean(trigger) && <DialogTrigger asChild>{trigger}</DialogTrigger>}
			<DialogContent className={cn("max-w-lg", contentClassName)}>
				<DialogHeader
					className={cn(
						"flex justify-between",
						showBorder
							? "border-b border-grey-old-200 p-5 sm:p-6"
							: "px-5 sm:px-6 sm:pt-5 sm:pt-6",
					)}
				>
					<div className='flex flex-col justify-start gap-y-1.5'>
						{Boolean(title) && (
							<DialogTitle
								className={cn(
									"text-3xl font-medium text-black",
									titleClassName,
								)}
							>
								{title}
							</DialogTitle>
						)}
						{Boolean(description) && (
							<DialogDescription className='flex text-sm'>
								{description}
							</DialogDescription>
						)}
					</div>
					{closeButton && (
						<DialogPrimitive.Close className='flex size-9 items-center justify-center rounded-full transition-opacity focus:outline-none disabled:pointer-events-none md:size-8 lg:size-10 hover:lg:bg-black/20'>
							<X
								className={cn("size-6 md:size-6 lg:size-7", closeButtonClass)}
							/>
							<span className='sr-only'>Close</span>
						</DialogPrimitive.Close>
					)}
				</DialogHeader>
				<div className='overflow-auto p-5 sm:p-6'>{children}</div>

				{Boolean(footer) && (
					<DialogFooter className='h-12 sm:h-14 sm:justify-start'>
						<DialogClose asChild>{footer}</DialogClose>
					</DialogFooter>
				)}
			</DialogContent>
		</Dialog>
	);
};
export {
	Dialog,
	DialogPortal,
	DialogOverlay,
	DialogClose,
	DialogTrigger,
	DialogContent,
	DialogHeader,
	DialogFooter,
	DialogTitle,
	DialogDescription,
	DialogComponent,
};
