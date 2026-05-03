export function Footer() {
  return (
    <footer className="border-t border-border bg-card py-8">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} VoucherCompare. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Voucher information is updated daily. Always verify with the
            official app.
          </p>
        </div>
      </div>
    </footer>
  );
}
