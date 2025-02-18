import parse from "html-react-parser";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface AccordionComponentProps {
  isAccordionIconDefault?: boolean;
  accordionItems?: {
    headline: string;
    content: string;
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
              className="h-full"
            >
              <AccordionTrigger
                id={`accordion-item-${index + 1}`}
                aria-description={`Trigger to open content of - ${item.headline}`}
                isAccordionIconDefault={isAccordionIconDefault}
              >
                {item.headline}
              </AccordionTrigger>
              <AccordionContent
                aria-labelledby={`accordion-item-${index + 1}`}
                className="[&_a]:text-blue-600 [&_a]:underline"
              >
                {parse(item.content)}
              </AccordionContent>
            </AccordionItem>
          );
        })}
    </Accordion>
  );
}
