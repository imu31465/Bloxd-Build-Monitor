export const id = 40;
export const ids = [40];
export const modules = {
  40287: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      DUMP_GAP_MS: () => os,
      DiagSink: () => xs,
      ITEM_GAP_MS: () => ns,
      ITEM_METADATA_BYTES: () => bs,
      MAX_LINE_CHARS: () => Es,
      MAX_MESSAGE_BYTES: () => cs
    });
    const us = "bloxdDiagSinkDays",
      ns = 4e4,
      cs = 2048,
      Es = 400,
      Ks = 262144,
      bs = 1500,
      os = 6e5,
      Zs = new TextEncoder;

    function Us(ss) {
      return Zs.encode(ss).length
    }

    function Ps(ss) {
      return bs + Us(ss)
    }
    class xs {
      constructor(ss, ws) {
        this.claim = ss, this.deps = ws, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = ws.now()
      }
      start() {
        setInterval((() => {
          this.vo()
        }), ns), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(ss) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(ss) {
          const ws = ss.replace(/\n/g, " | ");
          if (ws.length <= Es) return ws;
          let Gs = Es - 3;
          const us = ws.charCodeAt(Gs - 1);
          return us >= 55296 && us <= 56319 && Gs--, `${ws.slice(0,Gs)}...`
        }(ss)) : this.dropped = !0)
      }
      vo() {
        this.deps.now() - this.lastDumpMs >= os && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < ns - 1e3) return;
        const ss = this.readDay(),
          ws = [];
        let Gs = 0,
          us = null;
        for (const ns of this.queue) {
          const Es = Us(ns) + (ws.length > 0 ? 1 : 0);
          if (Gs + Es > cs) break;
          const os = bs + Gs + Es;
          if (this.pageBytes + os > Ks) {
            us = "page";
            break
          }
          if (!this.dayFits(ss, ws.length + 1, os)) {
            us = "day";
            break
          }
          ws.push(ns), Gs += Es
        }
        null === us && this.dropped && ws.length === this.queue.length && (us = "page"), this.queue.splice(0, ws.length), ws.length > 0 && !this.sendCharged(ss, ws.join("\n"), ws.length, "lines") || null !== us && this.stopAt(us, ss)
      }
      queueDumps() {
        for (const [ss, ws] of this.deps.dumps()) {
          const Gs = ws.split("\n").slice(0, 20),
            us = Gs.join("\n");
          if (this.sentDumps.get(ss) !== us) {
            this.sentDumps.set(ss, us);
            for (const ws of Gs) this.add(`[dump:${ss}] ${ws}`)
          }
        }
      }
      stopAt(ss, ws) {
        this.stopped = !0, this.queue.length = 0;
        const Gs = "page" === ss ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === ss) {
          if (ws.capSent) return;
          ws.capSent = !0
        } else if (!this.dayFits(ws, 1, Ps(Gs))) return;
        this.sendCharged(ws, Gs, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(ss, ws, Gs) {
        return ss.lines + ws <= this.claim.perClientLines && ss.bytes + Gs <= this.dayBytes()
      }
      readDays() {
        var ss;
        return null !== (ss = this.deps.storage.getItem(us)) && void 0 !== ss ? ss : {}
      }
      readDay() {
        const ss = new Date(this.deps.now()).toISOString().slice(0, 10),
          ws = this.readDays()[this.claim.claimId];
        return (null === ws || void 0 === ws ? void 0 : ws.day) === ss ? ws : {
          day: ss,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(ss) {
        const ws = Object.fromEntries(Object.entries(this.readDays()).filter((ws => {
          let [, Gs] = ws;
          return Gs.day === ss.day
        })));
        return ws[this.claim.claimId] = ss, this.deps.storage.setItem(us, ws)
      }
      sendCharged(ss, ws, Gs, us) {
        const ns = Ps(ws);
        return ss.lines += Gs, ss.bytes += ns, this.writeDay(ss) ? (this.pageLines += Gs, this.pageBytes += ns, this.lastSentMs = this.deps.now(), this.deps.send(ws, {
          diag_kind: us
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);