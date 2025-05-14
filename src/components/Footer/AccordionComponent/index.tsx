import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

interface AccordionComponentProps {
  isAccordionIconDefault?: boolean;
  accordionItems?: {
    headline: string;
    contentData: {
      index: number;
      title: string;
      url: string;
    }[];
  }[];
}

export default function AccordionComponent({
  accordionItems,
  isAccordionIconDefault = true,
}: AccordionComponentProps) {
  return (
    <Accordion type="single" collapsible>
      {accordionItems &&
        accordionItems.length > 0 &&
        accordionItems.map((item, index) => {
          return (
            <AccordionItem
              value={`accordion-item-${index}`}
              key={`accordion-item-${index}`}
              className={cn(
                "mb-3.5 h-full border-b border-t-0 border-b-grey-200",
                index === accordionItems.length - 1 ? "mb-0" : "",
              )}
            >
              <AccordionTrigger
                id={`accordion-item-${index + 1}`}
                aria-description={`Trigger to open content of - ${item.headline}`}
                isAccordionIconDefault={isAccordionIconDefault}
                className="py-2 text-dark-900 text-base leading-[1.7]"
              >
                {item.headline}
              </AccordionTrigger>
              <AccordionContent
                aria-labelledby={`accordion-item-${index + 1}`}
                className=""
              >
                <ul className="flex flex-col pl-4">
                  {item.contentData.map((d) => (
                    <li
                      key={[d.index, d.url].join("-")}
                      className="mb-4 last:mb-0 list-none pl-0"
                    >
                      <a className="text-xs-plus text-dark-900" href={d.url}>
                        {d.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          );
        })}
    </Accordion>
  );
}
