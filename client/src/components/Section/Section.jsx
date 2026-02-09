const Section = ({ 
  children, 
  title, 
  subtitle, 
  className = "", 
  bgColor = "bg-white" 
}) => {
  return (
    <section className={`py-16 ${bgColor} ${className}`}>
      <div className="container">
        {(title || subtitle) && (
          <div className="text-center mb-12">
            {title && <h2 className="text-3xl font-bold text-secondary mb-4">{title}</h2>}
            {subtitle && (
              <p className="max-w-3xl mx-auto text-gray-600 text-lg">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}

export default Section
