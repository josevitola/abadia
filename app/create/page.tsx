import Link from "next/link";
import styles from "@/app/page.module.css";

const createOptions = [
  { href: "/create/work", title: "Obra", description: "Registrar una obra intelectual." },
  { href: "/create/edition", title: "Edición", description: "Registrar una publicación de una o más obras." },
  { href: "/create/book", title: "Libro", description: "Registrar un ejemplar, su dueño y ubicación actual." },
  { href: "/create/human", title: "Persona", description: "Registrar una persona del catálogo." },
];

export default function CreatePage() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>¿Qué quieres crear?</h1>
        <ul>
          {createOptions.map(({ href, title, description }) => (
            <li key={href}>
              <h2><Link href={href}>{title}</Link></h2>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
