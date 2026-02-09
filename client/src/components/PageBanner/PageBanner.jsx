const PageBanner = ({ title, subtitle, backgroundImage }) => {
  return (
    <div className="relative py-20 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('${backgroundImage}')` }}>
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="container relative z-10">
        <div className="text-white text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
          {subtitle && <p className="text-lg md:text-xl max-w-3xl mx-auto">{subtitle}</p>}
        </div>
      </div>
    </div>
  )
}

export default PageBanner
