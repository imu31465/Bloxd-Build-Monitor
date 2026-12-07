export const id = 40;
export const ids = [40];
export const modules = {
  39873: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      DUMP_GAP_MS: () => mb,
      DiagSink: () => Xb,
      ITEM_GAP_MS: () => Vb,
      ITEM_METADATA_BYTES: () => fb,
      MAX_LINE_CHARS: () => Sb,
      MAX_MESSAGE_BYTES: () => Hb
    });
    const Yb = "bloxdDiagSinkDays",
      Vb = 4e4,
      Hb = 2048,
      Sb = 400,
      rb = 262144,
      fb = 1500,
      mb = 6e5,
      Ab = new TextEncoder;

    function Fb(bb) {
      return Ab.encode(bb).length
    }

    function wb(bb) {
      return fb + Fb(bb)
    }
    class Xb {
      constructor(bb, Lb) {
        this.claim = bb, this.deps = Lb, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = Lb.now()
      }
      start() {
        setInterval((() => {
          this.pF()
        }), Vb), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(bb) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(bb) {
          const Lb = bb.replace(/\n/g, " | ");
          if (Lb.length <= Sb) return Lb;
          let Qb = Sb - 3;
          const Yb = Lb.charCodeAt(Qb - 1);
          return Yb >= 55296 && Yb <= 56319 && Qb--, `${Lb.slice(0,Qb)}...`
        }(bb)) : this.dropped = !0)
      }
      pF() {
        this.deps.now() - this.lastDumpMs >= mb && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < Vb - 1e3) return;
        const bb = this.readDay(),
          Lb = [];
        let Qb = 0,
          Yb = null;
        for (const Vb of this.queue) {
          const Sb = Fb(Vb) + (Lb.length > 0 ? 1 : 0);
          if (Qb + Sb > Hb) break;
          const mb = fb + Qb + Sb;
          if (this.pageBytes + mb > rb) {
            Yb = "page";
            break
          }
          if (!this.dayFits(bb, Lb.length + 1, mb)) {
            Yb = "day";
            break
          }
          Lb.push(Vb), Qb += Sb
        }
        null === Yb && this.dropped && Lb.length === this.queue.length && (Yb = "page"), this.queue.splice(0, Lb.length), Lb.length > 0 && !this.sendCharged(bb, Lb.join("\n"), Lb.length, "lines") || null !== Yb && this.stopAt(Yb, bb)
      }
      queueDumps() {
        for (const [bb, Lb] of this.deps.dumps()) {
          const Qb = Lb.split("\n").slice(0, 20),
            Yb = Qb.join("\n");
          if (this.sentDumps.get(bb) !== Yb) {
            this.sentDumps.set(bb, Yb);
            for (const Lb of Qb) this.add(`[dump:${bb}] ${Lb}`)
          }
        }
      }
      stopAt(bb, Lb) {
        this.stopped = !0, this.queue.length = 0;
        const Qb = "page" === bb ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === bb) {
          if (Lb.capSent) return;
          Lb.capSent = !0
        } else if (!this.dayFits(Lb, 1, wb(Qb))) return;
        this.sendCharged(Lb, Qb, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(bb, Lb, Qb) {
        return bb.lines + Lb <= this.claim.perClientLines && bb.bytes + Qb <= this.dayBytes()
      }
      readDays() {
        var bb;
        return null !== (bb = this.deps.storage.getItem(Yb)) && void 0 !== bb ? bb : {}
      }
      readDay() {
        const bb = new Date(this.deps.now()).toISOString().slice(0, 10),
          Lb = this.readDays()[this.claim.claimId];
        return (null === Lb || void 0 === Lb ? void 0 : Lb.day) === bb ? Lb : {
          day: bb,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(bb) {
        const Lb = Object.fromEntries(Object.entries(this.readDays()).filter((Lb => {
          let [, Qb] = Lb;
          return Qb.day === bb.day
        })));
        return Lb[this.claim.claimId] = bb, this.deps.storage.setItem(Yb, Lb)
      }
      sendCharged(bb, Lb, Qb, Yb) {
        const Vb = wb(Lb);
        return bb.lines += Qb, bb.bytes += Vb, this.writeDay(bb) ? (this.pageLines += Qb, this.pageBytes += Vb, this.lastSentMs = this.deps.now(), this.deps.send(Lb, {
          diag_kind: Yb
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);