interface FooterProps {
  text: string;
}

export function Footer({ text }: FooterProps) {
  return (
    <footer className="py-8 border-t border-[var(--border-color)]">
      <div className="container-landing">
        <p className="text-center text-sm text-[var(--text-muted)]">
          {text}
        </p>
      </div>
    </footer>
  );
}
