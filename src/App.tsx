import { useState } from 'react'
import './App.css'
import React from 'react'

export class SocialLink {
  linkName: string;
  linkArcana: string;
  linkRank: number;

  constructor(name: string, arcana: string, rank: number) {
    this.linkName = name;
    this.linkArcana = arcana;
    this.linkRank = rank;
  }
}

export function SocialLinkCard(){
  return (
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo6vVXJaL8p8rgtCIab3jRSgpyutLtuU_qFGVTzaPwCw&s=10" />
  )
}

export function CreateNewLink() {
  const [name, setName] = useState("");
  const [arcana, setArcana] = useState("");
  const [rank, setRank] = useState(0);
  const [links, setLinks] = useState<SocialLink[]>([]);

  const handleCreate = () => {
    const newLink = new SocialLink(name, arcana, rank);
    setLinks(prev => [...prev, newLink]);
    console.log("Created:", newLink);
  };

  return (
    <div>
      <SocialLinkCard/>
      <p>Name:</p>
      <input value={name} onChange={e => setName(e.target.value)} />
      <p>Arcana:</p>
      <input value={arcana} onChange={e => setArcana(e.target.value)} />
      <p>Rank:</p>
      <input
        type="number"
        value={rank}
        onChange={e => setRank(Number(e.target.value))}
      />

      <button onClick={handleCreate}>Forge New Link</button>

      {/* Display created links */}
      {links.map((link, i) => (
        <div key={i}>
          <strong>{link.linkName}</strong> — {link.linkArcana} (Rank {link.linkRank})
        </div>
      ))}
    </div>
  );
}

export default function App() {

  return (
    <>
      <section id="center">
        <div>
          <CreateNewLink/>

        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}
