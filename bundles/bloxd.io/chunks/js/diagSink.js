export const id = 40;
export const ids = [40];
export const modules = {
  39384: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      DUMP_GAP_MS: () => Fs,
      DiagSink: () => os,
      ITEM_GAP_MS: () => as,
      ITEM_METADATA_BYTES: () => vs,
      MAX_LINE_CHARS: () => bs,
      MAX_MESSAGE_BYTES: () => Ys
    });
    const Ps = "bloxdDiagSinkDays",
      as = 4e4,
      Ys = 2048,
      bs = 400,
      gs = 262144,
      vs = 1500,
      Fs = 6e5,
      zs = new TextEncoder;

    function Xs(ss) {
      return zs.encode(ss).length
    }

    function ds(ss) {
      return vs + Xs(ss)
    }
    class os {
      constructor(ss, Ms) {
        this.claim = ss, this.deps = Ms, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = Ms.now()
      }
      start() {
        setInterval((() => {
          this.iX()
        }), as), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(ss) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(ss) {
          const Ms = ss.replace(/\n/g, " | ");
          if (Ms.length <= bs) return Ms;
          let qs = bs - 3;
          const Ps = Ms.charCodeAt(qs - 1);
          return Ps >= 55296 && Ps <= 56319 && qs--, `${Ms.slice(0,qs)}...`
        }(ss)) : this.dropped = !0)
      }
      iX() {
        this.deps.now() - this.lastDumpMs >= Fs && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < as - 1e3) return;
        const ss = this.readDay(),
          Ms = [];
        let qs = 0,
          Ps = null;
        for (const as of this.queue) {
          const bs = Xs(as) + (Ms.length > 0 ? 1 : 0);
          if (qs + bs > Ys) break;
          const Fs = vs + qs + bs;
          if (this.pageBytes + Fs > gs) {
            Ps = "page";
            break
          }
          if (!this.dayFits(ss, Ms.length + 1, Fs)) {
            Ps = "day";
            break
          }
          Ms.push(as), qs += bs
        }
        null === Ps && this.dropped && Ms.length === this.queue.length && (Ps = "page"), this.queue.splice(0, Ms.length), Ms.length > 0 && !this.sendCharged(ss, Ms.join("\n"), Ms.length, "lines") || null !== Ps && this.stopAt(Ps, ss)
      }
      queueDumps() {
        for (const [ss, Ms] of this.deps.dumps()) {
          const qs = Ms.split("\n").slice(0, 20),
            Ps = qs.join("\n");
          if (this.sentDumps.get(ss) !== Ps) {
            this.sentDumps.set(ss, Ps);
            for (const Ms of qs) this.add(`[dump:${ss}] ${Ms}`)
          }
        }
      }
      stopAt(ss, Ms) {
        this.stopped = !0, this.queue.length = 0;
        const qs = "page" === ss ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === ss) {
          if (Ms.capSent) return;
          Ms.capSent = !0
        } else if (!this.dayFits(Ms, 1, ds(qs))) return;
        this.sendCharged(Ms, qs, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(ss, Ms, qs) {
        return ss.lines + Ms <= this.claim.perClientLines && ss.bytes + qs <= this.dayBytes()
      }
      readDays() {
        var ss;
        return null !== (ss = this.deps.storage.getItem(Ps)) && void 0 !== ss ? ss : {}
      }
      readDay() {
        const ss = new Date(this.deps.now()).toISOString().slice(0, 10),
          Ms = this.readDays()[this.claim.claimId];
        return (null === Ms || void 0 === Ms ? void 0 : Ms.day) === ss ? Ms : {
          day: ss,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(ss) {
        const Ms = Object.fromEntries(Object.entries(this.readDays()).filter((Ms => {
          let [, qs] = Ms;
          return qs.day === ss.day
        })));
        return Ms[this.claim.claimId] = ss, this.deps.storage.setItem(Ps, Ms)
      }
      sendCharged(ss, Ms, qs, Ps) {
        const as = ds(Ms);
        return ss.lines += qs, ss.bytes += as, this.writeDay(ss) ? (this.pageLines += qs, this.pageBytes += as, this.lastSentMs = this.deps.now(), this.deps.send(Ms, {
          diag_kind: Ps
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);