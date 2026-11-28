// Card slots adapted from the shadcn/ui registry for the site's plain CSS.
export function Card({ className = '', ...props }) {
  return <article data-slot="card" className={`card ${className}`.trim()} {...props} />;
}

export function CardHeader(props) {
  return <header data-slot="card-header" {...props} />;
}

export function CardContent(props) {
  return <div data-slot="card-content" {...props} />;
}

export function CardFooter(props) {
  return <div data-slot="card-footer" {...props} />;
}
