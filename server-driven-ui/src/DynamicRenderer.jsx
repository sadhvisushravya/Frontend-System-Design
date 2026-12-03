function Text({ title }) {
  return <p>{title}</p>
}

const componentRegistry = {
  text: Text,
}

const DynamicRenderer = ({component}) => {
    return (
        <>
            {component.map((item, index) => {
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

export default DynamicRenderer