export function OurStory() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-balance mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2015, Morya Selection began as a small family business with a simple vision: to make
                  high-quality traditional Indian menswear accessible to everyone. What started as a local store has now
                  grown into a trusted brand serving customers across the country.
                </p>
                <p>
                  Our journey has been driven by our commitment to quality, authenticity, and customer satisfaction. We
                  believe that every man deserves to look and feel his best, whether it's for a wedding, festival, or
                  any special occasion.
                </p>
                <p>
                  Today, we're proud to offer a unique "Book Now" service that allows our customers to try our products
                  at home before making a purchase, ensuring the perfect fit and style for every individual.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/images/MoryaShop_photo.jpg"
                alt="Morya Selection store"
                className="w-full h-96 object-fill rounded-lg shadow-yellow-200/20 shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
