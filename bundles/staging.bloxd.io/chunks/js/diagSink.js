export const id = 37;
export const ids = [37];
export const modules = {
  38887: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      DUMP_GAP_MS: () => Sx,
      DiagSink: () => Xx,
      ITEM_GAP_MS: () => Kx,
      ITEM_METADATA_BYTES: () => tx,
      MAX_LINE_CHARS: () => cx,
      MAX_MESSAGE_BYTES: () => hx
    });
    const rx = "bloxdDiagSinkDays",
      Kx = 4e4,
      hx = 2048,
      cx = 400,
      Jx = 262144,
      tx = 1500,
      Sx = 6e5,
      Dx = new TextEncoder;

    function ox(xx) {
      return Dx.encode(xx).length
    }

    function ix(xx) {
      return tx + ox(xx)
    }
    class Xx {
      constructor(xx, Hx) {
        this.claim = xx, this.deps = Hx, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = Hx.now()
      }
      start() {
        setInterval((() => {
          this.xi()
        }), Kx), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(xx) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(xx) {
          const Hx = xx.replace(/\n/g, " | ");
          if (Hx.length <= cx) return Hx;
          let Ox = cx - 3;
          const rx = Hx.charCodeAt(Ox - 1);
          return rx >= 55296 && rx <= 56319 && Ox--, `${Hx.slice(0,Ox)}...`
        }(xx)) : this.dropped = !0)
      }
      xi() {
        this.deps.now() - this.lastDumpMs >= Sx && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < Kx - 1e3) return;
        const xx = this.readDay(),
          Hx = [];
        let Ox = 0,
          rx = null;
        for (const Kx of this.queue) {
          const cx = ox(Kx) + (Hx.length > 0 ? 1 : 0);
          if (Ox + cx > hx) break;
          const Sx = tx + Ox + cx;
          if (this.pageBytes + Sx > Jx) {
            rx = "page";
            break
          }
          if (!this.dayFits(xx, Hx.length + 1, Sx)) {
            rx = "day";
            break
          }
          Hx.push(Kx), Ox += cx
        }
        null === rx && this.dropped && Hx.length === this.queue.length && (rx = "page"), this.queue.splice(0, Hx.length), Hx.length > 0 && !this.sendCharged(xx, Hx.join("\n"), Hx.length, "lines") || null !== rx && this.stopAt(rx, xx)
      }
      queueDumps() {
        for (const [xx, Hx] of this.deps.dumps()) {
          const Ox = Hx.split("\n").slice(0, 20),
            rx = Ox.join("\n");
          if (this.sentDumps.get(xx) !== rx) {
            this.sentDumps.set(xx, rx);
            for (const Hx of Ox) this.add(`[dump:${xx}] ${Hx}`)
          }
        }
      }
      stopAt(xx, Hx) {
        this.stopped = !0, this.queue.length = 0;
        const Ox = "page" === xx ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === xx) {
          if (Hx.capSent) return;
          Hx.capSent = !0
        } else if (!this.dayFits(Hx, 1, ix(Ox))) return;
        this.sendCharged(Hx, Ox, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(xx, Hx, Ox) {
        return xx.lines + Hx <= this.claim.perClientLines && xx.bytes + Ox <= this.dayBytes()
      }
      readDays() {
        var xx;
        return null !== (xx = this.deps.storage.getItem(rx)) && void 0 !== xx ? xx : {}
      }
      readDay() {
        const xx = new Date(this.deps.now()).toISOString().slice(0, 10),
          Hx = this.readDays()[this.claim.claimId];
        return (null === Hx || void 0 === Hx ? void 0 : Hx.day) === xx ? Hx : {
          day: xx,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(xx) {
        const Hx = Object.fromEntries(Object.entries(this.readDays()).filter((Hx => {
          let [, Ox] = Hx;
          return Ox.day === xx.day
        })));
        return Hx[this.claim.claimId] = xx, this.deps.storage.setItem(rx, Hx)
      }
      sendCharged(xx, Hx, Ox, rx) {
        const Kx = ix(Hx);
        return xx.lines += Ox, xx.bytes += Kx, this.writeDay(xx) ? (this.pageLines += Ox, this.pageBytes += Kx, this.lastSentMs = this.deps.now(), this.deps.send(Hx, {
          diag_kind: rx
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);