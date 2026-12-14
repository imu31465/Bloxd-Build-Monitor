export const id = 41;
export const ids = [41];
export const modules = {
  41160: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      DUMP_GAP_MS: () => Bp,
      DiagSink: () => jp,
      ITEM_GAP_MS: () => Tp,
      ITEM_METADATA_BYTES: () => ap,
      MAX_LINE_CHARS: () => Op,
      MAX_MESSAGE_BYTES: () => zp
    });
    const Zp = "bloxdDiagSinkDays",
      Tp = 4e4,
      zp = 2048,
      Op = 400,
      Dp = 262144,
      ap = 1500,
      Bp = 6e5,
      Ip = new TextEncoder;

    function lp(pp) {
      return Ip.encode(pp).length
    }

    function bp(pp) {
      return ap + lp(pp)
    }
    class jp {
      constructor(pp, op) {
        this.claim = pp, this.deps = op, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = op.now()
      }
      start() {
        setInterval((() => {
          this.Ll()
        }), Tp), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(pp) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(pp) {
          const op = pp.replace(/\n/g, " | ");
          if (op.length <= Op) return op;
          let gp = Op - 3;
          const Zp = op.charCodeAt(gp - 1);
          return Zp >= 55296 && Zp <= 56319 && gp--, `${op.slice(0,gp)}...`
        }(pp)) : this.dropped = !0)
      }
      Ll() {
        this.deps.now() - this.lastDumpMs >= Bp && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < Tp - 1e3) return;
        const pp = this.readDay(),
          op = [];
        let gp = 0,
          Zp = null;
        for (const Tp of this.queue) {
          const Op = lp(Tp) + (op.length > 0 ? 1 : 0);
          if (gp + Op > zp) break;
          const Bp = ap + gp + Op;
          if (this.pageBytes + Bp > Dp) {
            Zp = "page";
            break
          }
          if (!this.dayFits(pp, op.length + 1, Bp)) {
            Zp = "day";
            break
          }
          op.push(Tp), gp += Op
        }
        null === Zp && this.dropped && op.length === this.queue.length && (Zp = "page"), this.queue.splice(0, op.length), op.length > 0 && !this.sendCharged(pp, op.join("\n"), op.length, "lines") || null !== Zp && this.stopAt(Zp, pp)
      }
      queueDumps() {
        for (const [pp, op] of this.deps.dumps()) {
          const gp = op.split("\n").slice(0, 20),
            Zp = gp.join("\n");
          if (this.sentDumps.get(pp) !== Zp) {
            this.sentDumps.set(pp, Zp);
            for (const op of gp) this.add(`[dump:${pp}] ${op}`)
          }
        }
      }
      stopAt(pp, op) {
        this.stopped = !0, this.queue.length = 0;
        const gp = "page" === pp ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === pp) {
          if (op.capSent) return;
          op.capSent = !0
        } else if (!this.dayFits(op, 1, bp(gp))) return;
        this.sendCharged(op, gp, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(pp, op, gp) {
        return pp.lines + op <= this.claim.perClientLines && pp.bytes + gp <= this.dayBytes()
      }
      readDays() {
        var pp;
        return null !== (pp = this.deps.storage.getItem(Zp)) && void 0 !== pp ? pp : {}
      }
      readDay() {
        const pp = new Date(this.deps.now()).toISOString().slice(0, 10),
          op = this.readDays()[this.claim.claimId];
        return (null === op || void 0 === op ? void 0 : op.day) === pp ? op : {
          day: pp,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(pp) {
        const op = Object.fromEntries(Object.entries(this.readDays()).filter((op => {
          let [, gp] = op;
          return gp.day === pp.day
        })));
        return op[this.claim.claimId] = pp, this.deps.storage.setItem(Zp, op)
      }
      sendCharged(pp, op, gp, Zp) {
        const Tp = bp(op);
        return pp.lines += gp, pp.bytes += Tp, this.writeDay(pp) ? (this.pageLines += gp, this.pageBytes += Tp, this.lastSentMs = this.deps.now(), this.deps.send(op, {
          diag_kind: Zp
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);