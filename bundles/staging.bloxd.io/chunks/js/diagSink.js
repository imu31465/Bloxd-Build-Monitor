export const id = 41;
export const ids = [41];
export const modules = {
  40372: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      DUMP_GAP_MS: () => cx,
      DiagSink: () => Px,
      ITEM_GAP_MS: () => rx,
      ITEM_METADATA_BYTES: () => fx,
      MAX_LINE_CHARS: () => Bx,
      MAX_MESSAGE_BYTES: () => vx
    });
    const Kx = "bloxdDiagSinkDays",
      rx = 4e4,
      vx = 2048,
      Bx = 400,
      ox = 262144,
      fx = 1500,
      cx = 6e5,
      Tx = new TextEncoder;

    function px(xx) {
      return Tx.encode(xx).length
    }

    function hx(xx) {
      return fx + px(xx)
    }
    class Px {
      constructor(xx, Ex) {
        this.claim = xx, this.deps = Ex, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = Ex.now()
      }
      start() {
        setInterval((() => {
          this.zp()
        }), rx), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(xx) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(xx) {
          const Ex = xx.replace(/\n/g, " | ");
          if (Ex.length <= Bx) return Ex;
          let Hx = Bx - 3;
          const Kx = Ex.charCodeAt(Hx - 1);
          return Kx >= 55296 && Kx <= 56319 && Hx--, `${Ex.slice(0,Hx)}...`
        }(xx)) : this.dropped = !0)
      }
      zp() {
        this.deps.now() - this.lastDumpMs >= cx && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < rx - 1e3) return;
        const xx = this.readDay(),
          Ex = [];
        let Hx = 0,
          Kx = null;
        for (const rx of this.queue) {
          const Bx = px(rx) + (Ex.length > 0 ? 1 : 0);
          if (Hx + Bx > vx) break;
          const cx = fx + Hx + Bx;
          if (this.pageBytes + cx > ox) {
            Kx = "page";
            break
          }
          if (!this.dayFits(xx, Ex.length + 1, cx)) {
            Kx = "day";
            break
          }
          Ex.push(rx), Hx += Bx
        }
        null === Kx && this.dropped && Ex.length === this.queue.length && (Kx = "page"), this.queue.splice(0, Ex.length), Ex.length > 0 && !this.sendCharged(xx, Ex.join("\n"), Ex.length, "lines") || null !== Kx && this.stopAt(Kx, xx)
      }
      queueDumps() {
        for (const [xx, Ex] of this.deps.dumps()) {
          const Hx = Ex.split("\n").slice(0, 20),
            Kx = Hx.join("\n");
          if (this.sentDumps.get(xx) !== Kx) {
            this.sentDumps.set(xx, Kx);
            for (const Ex of Hx) this.add(`[dump:${xx}] ${Ex}`)
          }
        }
      }
      stopAt(xx, Ex) {
        this.stopped = !0, this.queue.length = 0;
        const Hx = "page" === xx ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === xx) {
          if (Ex.capSent) return;
          Ex.capSent = !0
        } else if (!this.dayFits(Ex, 1, hx(Hx))) return;
        this.sendCharged(Ex, Hx, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(xx, Ex, Hx) {
        return xx.lines + Ex <= this.claim.perClientLines && xx.bytes + Hx <= this.dayBytes()
      }
      readDays() {
        var xx;
        return null !== (xx = this.deps.storage.getItem(Kx)) && void 0 !== xx ? xx : {}
      }
      readDay() {
        const xx = new Date(this.deps.now()).toISOString().slice(0, 10),
          Ex = this.readDays()[this.claim.claimId];
        return (null === Ex || void 0 === Ex ? void 0 : Ex.day) === xx ? Ex : {
          day: xx,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(xx) {
        const Ex = Object.fromEntries(Object.entries(this.readDays()).filter((Ex => {
          let [, Hx] = Ex;
          return Hx.day === xx.day
        })));
        return Ex[this.claim.claimId] = xx, this.deps.storage.setItem(Kx, Ex)
      }
      sendCharged(xx, Ex, Hx, Kx) {
        const rx = hx(Ex);
        return xx.lines += Hx, xx.bytes += rx, this.writeDay(xx) ? (this.pageLines += Hx, this.pageBytes += rx, this.lastSentMs = this.deps.now(), this.deps.send(Ex, {
          diag_kind: Kx
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);