export interface ImageOption {
  src: string;
  label: string;
}

export const imageLibrary: ImageOption[] = [
  { src: "/images/church-interior.jpg", label: "Interior gereja terang" },
  { src: "/images/hero.jpg", label: "Jendela kaca patri" },
  { src: "/images/church-3.jpg", label: "Ruang ibadah klasik" },
  { src: "/images/church-exterior.jpg", label: "Gedung gereja" },
  { src: "/images/congregation.jpg", label: "Jemaat beribadah" },
  { src: "/images/church-2.jpg", label: "Doa bersama" },
  { src: "/images/bible.jpg", label: "Alkitab terbuka" },
  { src: "/images/community.jpg", label: "Kebersamaan jemaat" },
  { src: "/images/friends-table.jpg", label: "Komunitas muda" },
  { src: "/images/youth.jpg", label: "Pemuridan pemuda" },
  { src: "/images/kids.jpg", label: "Sekolah Minggu" },
  { src: "/images/worship.jpg", label: "Pujian dan penyembahan" },
  { src: "/images/church-4.jpg", label: "Konser pujian" },
  { src: "/images/choir.jpg", label: "Pelayanan musik" },
  { src: "/images/drums.jpg", label: "Perlengkapan musik" },
  { src: "/images/sunrise.jpg", label: "Pemandangan pagi" },
  { src: "/images/tree.jpg", label: "Pohon yang berakar" },
];

export const defaultCoverImage = "/images/church-interior.jpg";

export function isKnownImage(src: string) {
  return imageLibrary.some((image) => image.src === src);
}

export function imageLabel(src: string) {
  return imageLibrary.find((image) => image.src === src)?.label ?? "Gambar gereja";
}
