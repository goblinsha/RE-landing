import { Card, CardContent, CardHeader } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const coaches = [
  {
    id: "c1",
    name: "Avery Cole",
    title: "Principal, 1,100+ units transacted",
    img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=800&auto=format&fit=crop",
    bio: "Avery has operated in multifamily and SFR portfolios across the Southeast, specializing in value-add acquisitions and debt/equity structuring.",
  },
  {
    id: "c2",
    name: "Morgan Lee",
    title: "Director of Acquisitions",
    img: "https://images.unsplash.com/photo-1541534401786-2077eed87a72?q=80&w=800&auto=format&fit=crop",
    bio: "Morgan leads deal sourcing and underwriting standards. Built the direct-to-seller engine used by 150+ operators.",
  },
];

export function Coaches() {
  return (
    <section className="bg-accent/30">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2>Meet your coaches</h2>
          <p>Operators first. Coaches second. We work deals with you — not just theory.</p>
        </div>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {coaches.map((c) => (
            <li key={c.id}>
              <Card className="h-full overflow-hidden">
                <div className="aspect-[16/9]">
                  <ImageWithFallback src={c.img} alt={`${c.name} headshot`} className="size-full object-cover" />
                </div>
                <CardHeader>
                  <h3>{c.name}</h3>
                  <p className="text-muted-foreground">{c.title}</p>
                </CardHeader>
                <CardContent>
                  <p>{c.bio}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
