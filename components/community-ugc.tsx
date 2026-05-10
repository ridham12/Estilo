import Image from "next/image";

const ugc = [
  {
    handle: "@naya.moves",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&h=1100&q=82",
    note: "after class layer"
  },
  {
    handle: "@metro.aarav",
    image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&h=1100&q=82",
    note: "daily graphic fit"
  },
  {
    handle: "@streetarchive",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&h=1100&q=82",
    note: "wide denim repeat"
  },
  {
    handle: "@localdrop",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&h=1100&q=82",
    note: "campus hallway"
  }
];

export function CommunityUgc() {
  return (
    <section className="section-pad border-y hairline">
      <div className="content-max">
        <div className="mb-8 grid gap-4 md:grid-cols-[1fr_.7fr] md:items-end">
          <div>
            <p className="eyebrow">Community signal</p>
            <h2 className="display-type mt-3 text-[clamp(3.2rem,8vw,8rem)]">Worn Outside</h2>
          </div>
          <p className="body-muted">
            UGC-ready tiles keep the brand social, shoppable, and emotionally close to the audience.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {ugc.map((post, index) => (
            <article key={post.handle} className={`image-frame group aspect-[3/4] ${index === 1 ? "md:mt-10" : index === 2 ? "md:-mt-6" : ""}`}>
              <Image src={post.image} alt={`${post.handle} wearing ESTILO`} fill sizes="(max-width: 768px) 46vw, 23vw" className="object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                <p className="text-xs font-black">{post.handle}</p>
                <p className="text-[11px] text-white/68">{post.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
