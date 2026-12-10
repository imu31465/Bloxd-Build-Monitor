export const id = 41;
export const ids = [41];
export const modules = {
  40167: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      DUMP_GAP_MS: () => gr,
      DiagSink: () => Er,
      ITEM_GAP_MS: () => xr,
      ITEM_METADATA_BYTES: () => Rr,
      MAX_LINE_CHARS: () => Zr,
      MAX_MESSAGE_BYTES: () => Vr
    });
    const mr = "bloxdDiagSinkDays",
      xr = 4e4,
      Vr = 2048,
      Zr = 400,
      dr = 262144,
      Rr = 1500,
      gr = 6e5,
      Xr = new TextEncoder;

    function nr(rr) {
      return Xr.encode(rr).length
    }

    function Sr(rr) {
      return Rr + nr(rr)
    }
    class Er {
      constructor(rr, Wr) {
        this.claim = rr, this.deps = Wr, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = Wr.now()
      }
      start() {
        setInterval((() => {
          this.yn()
        }), xr), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(rr) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(rr) {
          const Wr = rr.replace(/\n/g, " | ");
          if (Wr.length <= Zr) return Wr;
          let or = Zr - 3;
          const mr = Wr.charCodeAt(or - 1);
          return mr >= 55296 && mr <= 56319 && or--, `${Wr.slice(0,or)}...`
        }(rr)) : this.dropped = !0)
      }
      yn() {
        this.deps.now() - this.lastDumpMs >= gr && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < xr - 1e3) return;
        const rr = this.readDay(),
          Wr = [];
        let or = 0,
          mr = null;
        for (const xr of this.queue) {
          const Zr = nr(xr) + (Wr.length > 0 ? 1 : 0);
          if (or + Zr > Vr) break;
          const gr = Rr + or + Zr;
          if (this.pageBytes + gr > dr) {
            mr = "page";
            break
          }
          if (!this.dayFits(rr, Wr.length + 1, gr)) {
            mr = "day";
            break
          }
          Wr.push(xr), or += Zr
        }
        null === mr && this.dropped && Wr.length === this.queue.length && (mr = "page"), this.queue.splice(0, Wr.length), Wr.length > 0 && !this.sendCharged(rr, Wr.join("\n"), Wr.length, "lines") || null !== mr && this.stopAt(mr, rr)
      }
      queueDumps() {
        for (const [rr, Wr] of this.deps.dumps()) {
          const or = Wr.split("\n").slice(0, 20),
            mr = or.join("\n");
          if (this.sentDumps.get(rr) !== mr) {
            this.sentDumps.set(rr, mr);
            for (const Wr of or) this.add(`[dump:${rr}] ${Wr}`)
          }
        }
      }
      stopAt(rr, Wr) {
        this.stopped = !0, this.queue.length = 0;
        const or = "page" === rr ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === rr) {
          if (Wr.capSent) return;
          Wr.capSent = !0
        } else if (!this.dayFits(Wr, 1, Sr(or))) return;
        this.sendCharged(Wr, or, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(rr, Wr, or) {
        return rr.lines + Wr <= this.claim.perClientLines && rr.bytes + or <= this.dayBytes()
      }
      readDays() {
        var rr;
        return null !== (rr = this.deps.storage.getItem(mr)) && void 0 !== rr ? rr : {}
      }
      readDay() {
        const rr = new Date(this.deps.now()).toISOString().slice(0, 10),
          Wr = this.readDays()[this.claim.claimId];
        return (null === Wr || void 0 === Wr ? void 0 : Wr.day) === rr ? Wr : {
          day: rr,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(rr) {
        const Wr = Object.fromEntries(Object.entries(this.readDays()).filter((Wr => {
          let [, or] = Wr;
          return or.day === rr.day
        })));
        return Wr[this.claim.claimId] = rr, this.deps.storage.setItem(mr, Wr)
      }
      sendCharged(rr, Wr, or, mr) {
        const xr = Sr(Wr);
        return rr.lines += or, rr.bytes += xr, this.writeDay(rr) ? (this.pageLines += or, this.pageBytes += xr, this.lastSentMs = this.deps.now(), this.deps.send(Wr, {
          diag_kind: mr
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);