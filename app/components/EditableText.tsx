"use client";

interface EditableTextProps {
    defaultText: string;
    as?: "h1" | "h2" | "h3" | "p" | "span";
    className?: string;
}

export default function EditableText({
    defaultText,
    as: Tag = "p",
    className = "",
}: EditableTextProps) {
    return (
        <Tag
            contentEditable
            suppressContentEditableWarning
            className={`outline-none transition-shadow duration-200 rounded px-1 -mx-1 ${className}`}
        >
            {defaultText}
        </Tag>
    );
}
