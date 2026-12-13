import { useEffect } from 'react'
import { GalleryHead } from '../components/PageHeads.jsx'
import PaperSeam, { SeamDefs } from '../components/PaperSeam.jsx'
import { AlbumsByProject } from '../components/pages/InnerSections.jsx'
import GallerySection from '../components/GallerySection.jsx'

/** Gallery — the full photo wall, then albums by project. */
export default function Gallery() {
  useEffect(() => { document.title = 'Gallery — NADI Foundation' }, [])
  return (
    <main id="main">
      <SeamDefs />
      <GalleryHead next="#F7F5EF" crumbs={['Gallery']} eyebrow="Photographs, 2025–2026"
        title={['Gallery.', 'A year in pictures.']}
        intro="Classrooms, cafés, convocations and campaigns — NADI's year, as the camera saw it." />
      <GallerySection n="01" />
      <PaperSeam to="#EFEBE0" seed={61} />
      <AlbumsByProject />
    </main>
  )
}
