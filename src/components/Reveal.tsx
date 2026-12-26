/** Slides open from top to bottom. The content stays in the HTML, for search engines. */
export function Reveal({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <div inert={!open} className={`-mx-2 grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
      {/* The padding leaves room for the focus ring */}
      <div className="min-h-0 overflow-hidden"><div className="px-2 pb-2">{children}</div></div>
    </div>
  );
}
