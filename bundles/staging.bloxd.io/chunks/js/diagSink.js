export const id = 40;
export const ids = [40];
export const modules = {
  39872: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      DUMP_GAP_MS: () => zx,
      DiagSink: () => wx,
      ITEM_GAP_MS: () => Px,
      ITEM_METADATA_BYTES: () => fx,
      MAX_LINE_CHARS: () => bx,
      MAX_MESSAGE_BYTES: () => Ux
    });
    const Zx = "bloxdDiagSinkDays",
      Px = 4e4,
      Ux = 2048,
      bx = 400,
      Fx = 262144,
      fx = 1500,
      zx = 6e5,
      kx = new TextEncoder;

    function sx(xx) {
      return kx.encode(xx).length
    }

    function ax(xx) {
      return fx + sx(xx)
    }
    class wx {
      constructor(xx, px) {
        this.claim = xx, this.deps = px, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = px.now()
      }
      start() {
        setInterval((() => {
          this.Hs()
        }), Px), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(xx) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(xx) {
          const px = xx.replace(/\n/g, " | ");
          if (px.length <= bx) return px;
          let gx = bx - 3;
          const Zx = px.charCodeAt(gx - 1);
          return Zx >= 55296 && Zx <= 56319 && gx--, `${px.slice(0,gx)}...`
        }(xx)) : this.dropped = !0)
      }
      Hs() {
        this.deps.now() - this.lastDumpMs >= zx && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < Px - 1e3) return;
        const xx = this.readDay(),
          px = [];
        let gx = 0,
          Zx = null;
        for (const Px of this.queue) {
          const bx = sx(Px) + (px.length > 0 ? 1 : 0);
          if (gx + bx > Ux) break;
          const zx = fx + gx + bx;
          if (this.pageBytes + zx > Fx) {
            Zx = "page";
            break
          }
          if (!this.dayFits(xx, px.length + 1, zx)) {
            Zx = "day";
            break
          }
          px.push(Px), gx += bx
        }
        null === Zx && this.dropped && px.length === this.queue.length && (Zx = "page"), this.queue.splice(0, px.length), px.length > 0 && !this.sendCharged(xx, px.join("\n"), px.length, "lines") || null !== Zx && this.stopAt(Zx, xx)
      }
      queueDumps() {
        for (const [xx, px] of this.deps.dumps()) {
          const gx = px.split("\n").slice(0, 20),
            Zx = gx.join("\n");
          if (this.sentDumps.get(xx) !== Zx) {
            this.sentDumps.set(xx, Zx);
            for (const px of gx) this.add(`[dump:${xx}] ${px}`)
          }
        }
      }
      stopAt(xx, px) {
        this.stopped = !0, this.queue.length = 0;
        const gx = "page" === xx ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === xx) {
          if (px.capSent) return;
          px.capSent = !0
        } else if (!this.dayFits(px, 1, ax(gx))) return;
        this.sendCharged(px, gx, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(xx, px, gx) {
        return xx.lines + px <= this.claim.perClientLines && xx.bytes + gx <= this.dayBytes()
      }
      readDays() {
        var xx;
        return null !== (xx = this.deps.storage.getItem(Zx)) && void 0 !== xx ? xx : {}
      }
      readDay() {
        const xx = new Date(this.deps.now()).toISOString().slice(0, 10),
          px = this.readDays()[this.claim.claimId];
        return (null === px || void 0 === px ? void 0 : px.day) === xx ? px : {
          day: xx,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(xx) {
        const px = Object.fromEntries(Object.entries(this.readDays()).filter((px => {
          let [, gx] = px;
          return gx.day === xx.day
        })));
        return px[this.claim.claimId] = xx, this.deps.storage.setItem(Zx, px)
      }
      sendCharged(xx, px, gx, Zx) {
        const Px = ax(px);
        return xx.lines += gx, xx.bytes += Px, this.writeDay(xx) ? (this.pageLines += gx, this.pageBytes += Px, this.lastSentMs = this.deps.now(), this.deps.send(px, {
          diag_kind: Zx
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);