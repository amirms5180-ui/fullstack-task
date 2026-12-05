import { cva,type VariantProps } from "class-variance-authority"


const button=cva(
    "rounded-full font-medium inline-flex items-center justify-center whitespace-nowrap",
    {
        variants:{
            variant:{
                primary:" bg-primary-05 text-white hover:bg-primary-02 cursor-pointer ",
                outline:" bg-transparent border border-primary-05  text-primary-05 ",
                soft:" bg-primary-12 border-primary-05 text-primary-05  border border-primary-05",
                tertiary:"border-0 text-primary-05 underline ",
                disable:"border-0 bg-black-10 text-black-08"
            },
             size: {
             small: "px-10 pt-[10px] pb-[9px] text-body-sm",
              medium: "py-[10px] px-10 text-body-md",
             large: " px-10 pt-[14px] pb-[13] text-body-lg",
            },
           
        },
         defaultVariants: {
              variant: "primary",
             size: "medium",
            },
    }
)
type ButtonProps = React.ComponentProps<"button"> & VariantProps<typeof button>;

export default function Button({ variant, size, className, ...props }: ButtonProps) {
  return <button className={button({ variant, size, className })} {...props} />;
}