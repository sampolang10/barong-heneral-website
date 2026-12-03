import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

const recipient = "inquiries.barongheneralph@gmail.com"

interface Props {
    view?: "form" | "product"
    contactPath?: string
    style?: React.CSSProperties
}

const action: React.CSSProperties = {
    display: "inline-block", background: "#780003", color: "#fff",
    padding: "14px 22px", border: 0, borderRadius: 0, cursor: "pointer",
    font: "inherit", fontWeight: 600, textDecoration: "none", textAlign: "center",
}

const field: React.CSSProperties = {
    display: "block", boxSizing: "border-box", width: "100%", marginTop: 6,
    padding: "12px 14px", border: "1px solid #888", borderRadius: 0,
    background: "#fff", color: "#191919", font: "inherit",
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function CatalogInquiry({ view = "form", contactPath = "/contact", style }: Props) {
    const id = React.useId()
    const [product, setProduct] = React.useState("")
    const [contactLink, setContactLink] = React.useState(contactPath)

    React.useEffect(() => {
        const page = new URL(window.location.href)
        if (view === "form") {
            setProduct((page.searchParams.get("product") || "").slice(0, 150))
        } else {
            const slug = page.pathname.split("/").filter(Boolean).pop()
            const target = new URL(contactPath, page.origin)
            if (slug) target.searchParams.set("product", slug)
            setContactLink(target.pathname + target.search)
        }
    }, [view, contactPath])

    if (view === "product") {
        return <a href={contactLink} style={{ ...style, ...action, boxSizing: "border-box" }}>Inquire about this product</a>
    }

    function openEmail(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const fields = new FormData(event.currentTarget)
        const subject = product.trim() ? "Product inquiry · " + product.trim() : "Barong Heneral inquiry"
        const body = [
            "Name: " + fields.get("name"),
            "Phone: " + (fields.get("phone") || "Not supplied"),
            "Product or style: " + (product.trim() || "General inquiry"),
            "", String(fields.get("message") || ""),
        ].join("\r\n")
        window.location.href = "mailto:" + recipient + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body)
    }

    return (
        <form onSubmit={openEmail} aria-label="Product or consultation inquiry"
            style={{ ...style, width: "100%", height: "auto", display: "grid", gap: 18, fontFamily: "Inter, Arial, sans-serif", color: "#191919" }}>
            <label htmlFor={id + "-name"}>Name
                <input id={id + "-name"} name="name" required autoComplete="name" maxLength={100} style={field} />
            </label>
            <label htmlFor={id + "-phone"}>Phone (optional)
                <input id={id + "-phone"} name="phone" type="tel" autoComplete="tel" maxLength={40} style={field} />
            </label>
            <label htmlFor={id + "-product"}>Product or style (optional)
                <input id={id + "-product"} value={product} onChange={e => setProduct(e.target.value)} maxLength={150} style={field} />
            </label>
            <label htmlFor={id + "-message"}>Your inquiry
                <textarea id={id + "-message"} name="message" required rows={4} maxLength={1200} style={field} />
            </label>
            <div><button type="submit" style={action}>Open email draft</button></div>
            <p style={{ margin: 0, lineHeight: 1.5, overflowWrap: "anywhere" }}>
                Review and send the message in your email app. You can also email{" "}
                <a href={"mailto:" + recipient} style={{ color: "#780003" }}>{recipient}</a>.
            </p>
        </form>
    )
}

addPropertyControls(CatalogInquiry, {
    view: { type: ControlType.Enum, options: ["form", "product"], defaultValue: "form" },
    contactPath: { type: ControlType.String, title: "Inquiry page", defaultValue: "/contact", hidden: props => props.view !== "product" },
})
