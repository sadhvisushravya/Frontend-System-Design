function Text({ title }) {
  return <p>{title}</p>
}

export function Carousel({children}) {
    return <DynamicRenderer component={children} />
}

function ProductCard({title, price}) {
    return <p>{title} : ${price}</p>
}

const componentRegistry = {
  text: Text,
  carousel: Carousel,
  productCard: ProductCard
}

export default function DynamicRenderer({component}) {
    return (
        <>
            {component?.map((item, index) => {
                if(!Object.hasOwn(componentRegistry, item.type)) {
                   return <p key={index}>Unknown component: {item.type}</p>
                }
                const Component = componentRegistry[item.type];
            
            return (
                <Component key={`${item.title}-${index}`} {...item}/>
            )
            
            })}
        </>
    )
    
}

