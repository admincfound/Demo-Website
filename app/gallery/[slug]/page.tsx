import { notFound } from "next/navigation";
import GalleryAlbumClient from "../../components/GalleryAlbumClient";
import { galleryAlbums } from "../../lib/gallery";

export function generateStaticParams(){ return galleryAlbums.map(album => ({slug:album.slug})); }

export default async function GalleryAlbumPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const album=galleryAlbums.find(x=>x.slug===slug);
 if(!album) notFound();
 return <GalleryAlbumClient album={album}/>;
}
