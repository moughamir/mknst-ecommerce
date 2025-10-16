import type { ReactNode } from "react";

export interface PageTemplateProps {
  children: ReactNode;
  title: string;
  description?: string;
  className?: string;
}

export function PageTemplate({
  children,
  title,
  description,
  className = "",
}: PageTemplateProps) {
  return (
    <div className={`flex min-h-screen flex-col ${className}`}>
      <div className="container mx-auto flex-1 px-4 py-8 md:px-6 md:py-12 lg:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center md:mb-12">
            <h1 className="mb-3 text-balance text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              {title}
            </h1>
            {description && (
              <p className="text-pretty text-sm text-muted-foreground md:text-base">
                {description}
              </p>
            )}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
