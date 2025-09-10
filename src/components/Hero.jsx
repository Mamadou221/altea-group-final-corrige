export default function Hero({ title, subtitle, image }) {
  return (
    <section className="relative h-96 w-full">
      <img src={image} alt={title} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-white">
        <h2 className="text-4xl font-bold mb-4">{title}</h2>
        <p className="text-xl">{subtitle}</p>
      </div>
    </section>
  )
}
