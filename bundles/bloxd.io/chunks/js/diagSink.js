export const id = 40;
export const ids = [40];
export const modules = {
  39510: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      DUMP_GAP_MS: () => hs,
      DiagSink: () => qs,
      ITEM_GAP_MS: () => os,
      ITEM_METADATA_BYTES: () => zs,
      MAX_LINE_CHARS: () => Ps,
      MAX_MESSAGE_BYTES: () => Es
    });
    const ks = "bloxdDiagSinkDays",
      os = 4e4,
      Es = 2048,
      Ps = 400,
      Os = 262144,
      zs = 1500,
      hs = 6e5,
      ps = new TextEncoder;

    function xs(ss) {
      return ps.encode(ss).length
    }

    function Ds(ss) {
      return zs + xs(ss)
    }
    class qs {
      constructor(ss, Cs) {
        this.claim = ss, this.deps = Cs, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = Cs.now()
      }
      start() {
        setInterval((() => {
          this.kD()
        }), os), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(ss) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(ss) {
          const Cs = ss.replace(/\n/g, " | ");
          if (Cs.length <= Ps) return Cs;
          let ts = Ps - 3;
          const ks = Cs.charCodeAt(ts - 1);
          return ks >= 55296 && ks <= 56319 && ts--, `${Cs.slice(0,ts)}...`
        }(ss)) : this.dropped = !0)
      }
      kD() {
        this.deps.now() - this.lastDumpMs >= hs && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < os - 1e3) return;
        const ss = this.readDay(),
          Cs = [];
        let ts = 0,
          ks = null;
        for (const os of this.queue) {
          const Ps = xs(os) + (Cs.length > 0 ? 1 : 0);
          if (ts + Ps > Es) break;
          const hs = zs + ts + Ps;
          if (this.pageBytes + hs > Os) {
            ks = "page";
            break
          }
          if (!this.dayFits(ss, Cs.length + 1, hs)) {
            ks = "day";
            break
          }
          Cs.push(os), ts += Ps
        }
        null === ks && this.dropped && Cs.length === this.queue.length && (ks = "page"), this.queue.splice(0, Cs.length), Cs.length > 0 && !this.sendCharged(ss, Cs.join("\n"), Cs.length, "lines") || null !== ks && this.stopAt(ks, ss)
      }
      queueDumps() {
        for (const [ss, Cs] of this.deps.dumps()) {
          const ts = Cs.split("\n").slice(0, 20),
            ks = ts.join("\n");
          if (this.sentDumps.get(ss) !== ks) {
            this.sentDumps.set(ss, ks);
            for (const Cs of ts) this.add(`[dump:${ss}] ${Cs}`)
          }
        }
      }
      stopAt(ss, Cs) {
        this.stopped = !0, this.queue.length = 0;
        const ts = "page" === ss ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === ss) {
          if (Cs.capSent) return;
          Cs.capSent = !0
        } else if (!this.dayFits(Cs, 1, Ds(ts))) return;
        this.sendCharged(Cs, ts, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(ss, Cs, ts) {
        return ss.lines + Cs <= this.claim.perClientLines && ss.bytes + ts <= this.dayBytes()
      }
      readDays() {
        var ss;
        return null !== (ss = this.deps.storage.getItem(ks)) && void 0 !== ss ? ss : {}
      }
      readDay() {
        const ss = new Date(this.deps.now()).toISOString().slice(0, 10),
          Cs = this.readDays()[this.claim.claimId];
        return (null === Cs || void 0 === Cs ? void 0 : Cs.day) === ss ? Cs : {
          day: ss,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(ss) {
        const Cs = Object.fromEntries(Object.entries(this.readDays()).filter((Cs => {
          let [, ts] = Cs;
          return ts.day === ss.day
        })));
        return Cs[this.claim.claimId] = ss, this.deps.storage.setItem(ks, Cs)
      }
      sendCharged(ss, Cs, ts, ks) {
        const os = Ds(Cs);
        return ss.lines += ts, ss.bytes += os, this.writeDay(ss) ? (this.pageLines += ts, this.pageBytes += os, this.lastSentMs = this.deps.now(), this.deps.send(Cs, {
          diag_kind: ks
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);