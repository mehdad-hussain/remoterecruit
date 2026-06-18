import { faqItems } from '../../data/content'
import { AnimateOnScroll } from '../ui/animate-on-scroll'
import { Button } from '../ui/button'

export function FaqSection() {
  return (
    <section className="bg-white py-16 md:py-24" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-5xl px-5 md:px-8 lg:px-12">
        <AnimateOnScroll>
          <h2
            id="faq-heading"
            className="text-3xl font-medium text-ink md:text-[40px] md:leading-[52px]"
          >
            Common Questions
          </h2>
        </AnimateOnScroll>

        <div className="mt-12 space-y-10">
          {faqItems.map((item, index) => (
            <AnimateOnScroll key={item.question} delay={index * 0.08}>
              <article>
                <h3 className="text-lg font-medium text-ink md:text-[19px]">{item.question}</h3>
                <p className="mt-3 text-base leading-8 text-muted md:text-[19px] md:leading-[35px]">
                  {item.answer}
                </p>
              </article>
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll delay={0.3}>
          <Button variant="outline" className="mt-12 px-8 py-4 text-base">
            More Questions
          </Button>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
