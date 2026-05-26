import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const features = [
  {
    title: "Massages personnalisés",
    description:
      "Soins ciblés pour soulager les tensions, revitaliser la peau et rétablir votre énergie.",
  },
  {
    title: "Espace zen intimiste",
    description:
      "Une atmosphère apaisante avec lumière douce, senteurs naturelles et confort total.",
  },
  {
    title: "Rituel beauté et détente",
    description:
      "Un parcours complet alliant gommage, enveloppement et massage relaxant.",
  },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <Badge variant="secondary">Spa Sento</Badge>
            <h1 className="max-w-2xl text-4xl font-heading font-semibold tracking-tight sm:text-5xl">
              Bienvenue dans votre oasis de calme et de renouveau.
            </h1>
            <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              Découvrez des soins sur mesure, des espaces dédiés au bien-être et un service attentif qui
              transforme chaque visite en un moment hors du temps.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button>Réserver maintenant</Button>
              <Button variant="outline">Voir les soins</Button>
            </div>
          </div>

          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle>Offre signature</CardTitle>
              <CardDescription>
                90 minutes de détente avec gommage, massage et soin visage pour une peau lumineuse.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 rounded-3xl border border-border bg-muted/70 p-5">
                <p className="text-sm text-muted-foreground">Inclus :</p>
                <ul className="space-y-2 text-sm">
                  <li>• Massage relaxant</li>
                  <li>• Soin aromatique personnalisé</li>
                  <li>• Pause thé et fruits frais</li>
                </ul>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl bg-background/80 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Durée</p>
                  <p className="mt-2 text-lg font-semibold">90 min</p>
                </div>
                <div className="rounded-3xl bg-background/80 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Prix</p>
                  <p className="mt-2 text-lg font-semibold">95€</p>
                </div>
              </div>
            </CardContent>
            <CardFooter className="justify-end">
              <Button>Voir l'offre</Button>
            </CardFooter>
          </Card>
        </section>

        <section className="mt-16 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="border-border bg-card/80">
              <CardHeader>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="mt-16 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="space-y-6">
            <Badge variant="default">Expérience</Badge>
            <h2 className="text-3xl font-heading font-semibold tracking-tight sm:text-4xl">
              Une parenthèse sereine, pensée pour votre corps et votre esprit.
            </h2>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground">
              Spa Sento vous accueille dans un décor élégant et tranquille, avec des protocoles experts,
              des produits naturels et une attention personnalisée à chaque instant.
            </p>
          </div>

          <Card className="rounded-[2rem] border-border bg-card/90 p-6 shadow-lg shadow-muted/10">
            <CardHeader>
              <CardTitle>Réserver une consultation</CardTitle>
              <CardDescription>
                Laissez-nous vos informations et nous vous rappelons pour établir votre rituel idéal.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3">
                <Label htmlFor="name">Votre nom</Label>
                <Input id="name" placeholder="Marie" />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="email">E-mail</Label>
                <Input id="email" type="email" placeholder="marie@example.com" />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="message">Message</Label>
                <Input id="message" placeholder="Je souhaite un soin détente..." />
              </div>
            </CardContent>
            <CardFooter className="justify-between gap-3">
              <span className="text-sm text-muted-foreground">Prise de contact rapide</span>
              <Button>Envoyer</Button>
            </CardFooter>
          </Card>
        </section>
      </main>
    </div>
  );
};

export default Home;