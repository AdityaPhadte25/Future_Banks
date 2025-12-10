export default function Footer(){
  return (
    <footer className="mt-12 border-t bg-white">
      <div className="container py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <p className="font-semibold">4th Annual Future Banks Summit</p>
          <p className="text-sm text-muted">September 11–12, 2023 • Riyadh Marriott Hotel</p>
        </div>

        <div className="flex items-center gap-4">
          <a href="#" className="text-sm text-muted hover:text-primary">Privacy</a>
          <a href="#" className="text-sm text-muted hover:text-primary">Contact</a>
        </div>
      </div>
    </footer>
  )
}
