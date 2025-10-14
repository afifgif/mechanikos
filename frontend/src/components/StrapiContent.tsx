interface StrapiContentProps {
  content: any[];
  className?: string;
}

export default function StrapiContent({ content, className = "" }: StrapiContentProps) {
  if (!content || !Array.isArray(content)) {
    return null;
  }

  return (
    <div className={className}>
      {content.map((block: any, index: number) => {
        switch (block.type) {
          case 'paragraph':
            return (
              <p key={index} className="text-slate-600 dark:text-slate-300 mb-4">
                {block.children?.map((child: any, childIndex: number) => 
                  child.text || ''
                ).join('')}
              </p>
            );
          case 'heading':
            const HeadingTag = `h${block.level || 2}` as keyof JSX.IntrinsicElements;
            return (
              <HeadingTag key={index} className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
                {block.children?.map((child: any) => child.text || '').join('')}
              </HeadingTag>
            );
          case 'list':
            return (
              <ul key={index} className="list-disc list-inside text-slate-600 dark:text-slate-300 mb-4">
                {block.children?.map((item: any, itemIndex: number) => (
                  <li key={itemIndex}>
                    {item.children?.map((child: any) => child.text || '').join('')}
                  </li>
                ))}
              </ul>
            );
          default:
            return (
              <div key={index} className="text-slate-600 dark:text-slate-300 mb-4">
                {block.children?.map((child: any, childIndex: number) => 
                  child.text || ''
                ).join('')}
              </div>
            );
        }
      })}
    </div>
  );
}
