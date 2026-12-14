"""Add Wikimedia Commons photographs to the library (credit required, listed on /photo-credits), then re-emit media.ts.

python scripts/photos/commons.py "key=File:Name on Commons.jpg|alt text" ...
Photographer, licence and page are read from the file's Commons record; the key must already be in media-plan.ts.
"""
import io, json, os, re, subprocess, sys, time, urllib.parse, urllib.request
from PIL import Image, ImageOps

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
LIB = os.path.join(ROOT, "research", "photo-library.json")
UA = {"User-Agent": "TourmellohPhotoResearch/1.0 (tourmelloh.com)"}
LONG = 2600


def info(title):
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(dict(
        action="query", format="json", titles=title, prop="imageinfo", iiprop="url|size|extmetadata", iiurlwidth=LONG,
        iiextmetadatafilter="LicenseShortName|LicenseUrl|Artist"))
    page = next(iter(json.load(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60))["query"]["pages"].values()))
    return page["imageinfo"][0]


def main():
    lib = json.load(open(LIB, encoding="utf-8"))
    for arg in sys.argv[1:]:
        key, rest = arg.split("=", 1)
        title, alt = rest.split("|", 1)
        ii = info(title)
        meta = ii["extmetadata"]
        lic = meta["LicenseShortName"]["value"]
        by = re.sub(r"<[^>]+>", "", meta.get("Artist", {}).get("value", "")).strip() or "Wikimedia Commons contributor"
        src = ii["thumburl"] if ii["width"] > LONG else ii["url"]
        data = urllib.request.urlopen(urllib.request.Request(src, headers=UA), timeout=180).read()
        im = ImageOps.exif_transpose(Image.open(io.BytesIO(data))).convert("RGB")
        im.thumbnail((LONG, LONG), Image.Resampling.LANCZOS)
        im.save(os.path.join(ROOT, "public", "images", "library", f"{key}.webp"), "WEBP", quality=90, method=6)
        og = ImageOps.fit(im, (1200, 630), Image.Resampling.LANCZOS, centering=(0.5, 0.45))
        og.save(os.path.join(ROOT, "public", "og", f"{key}.jpg"), "JPEG", quality=86, optimize=True, progressive=True)
        lib[key] = {
            "src": f"/images/library/{key}.webp", "width": im.width, "height": im.height, "alt": alt, "by": by,
            "page": ii["descriptionurl"], "license": meta.get("LicenseUrl", {}).get("value", "https://creativecommons.org/publicdomain/zero/1.0/"),
            "licenseName": lic, "credit": lic.upper() != "CC0",
        }
        print(key, im.size, by, lic)
        time.sleep(2)
    json.dump(dict(sorted(lib.items())), open(LIB, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    subprocess.run([sys.executable, os.path.join(ROOT, "scripts", "photos", "emit.py")], check=True)


main()
