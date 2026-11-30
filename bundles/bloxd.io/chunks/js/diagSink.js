export const id = 37;
export const ids = [37];
export const modules = {
  38527: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      DUMP_GAP_MS: () => vs,
      DiagSink: () => Bs,
      ITEM_GAP_MS: () => ws,
      ITEM_METADATA_BYTES: () => Fs,
      MAX_LINE_CHARS: () => Ks,
      MAX_MESSAGE_BYTES: () => Ds
    });
    const Ts = "bloxdDiagSinkDays",
      ws = 4e4,
      Ds = 2048,
      Ks = 400,
      ls = 262144,
      Fs = 1500,
      vs = 6e5,
      Us = new TextEncoder;

    function Hs(ss) {
      return Us.encode(ss).length
    }

    function as(ss) {
      return Fs + Hs(ss)
    }
    class Bs {
      constructor(ss, Qs) {
        this.claim = ss, this.deps = Qs, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = Qs.now()
      }
      start() {
        setInterval((() => {
          this.kH()
        }), ws), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(ss) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(ss) {
          const Qs = ss.replace(/\n/g, " | ");
          if (Qs.length <= Ks) return Qs;
          let fs = Ks - 3;
          const Ts = Qs.charCodeAt(fs - 1);
          return Ts >= 55296 && Ts <= 56319 && fs--, `${Qs.slice(0,fs)}...`
        }(ss)) : this.dropped = !0)
      }
      kH() {
        this.deps.now() - this.lastDumpMs >= vs && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < ws - 1e3) return;
        const ss = this.readDay(),
          Qs = [];
        let fs = 0,
          Ts = null;
        for (const ws of this.queue) {
          const Ks = Hs(ws) + (Qs.length > 0 ? 1 : 0);
          if (fs + Ks > Ds) break;
          const vs = Fs + fs + Ks;
          if (this.pageBytes + vs > ls) {
            Ts = "page";
            break
          }
          if (!this.dayFits(ss, Qs.length + 1, vs)) {
            Ts = "day";
            break
          }
          Qs.push(ws), fs += Ks
        }
        null === Ts && this.dropped && Qs.length === this.queue.length && (Ts = "page"), this.queue.splice(0, Qs.length), Qs.length > 0 && !this.sendCharged(ss, Qs.join("\n"), Qs.length, "lines") || null !== Ts && this.stopAt(Ts, ss)
      }
      queueDumps() {
        for (const [ss, Qs] of this.deps.dumps()) {
          const fs = Qs.split("\n").slice(0, 20),
            Ts = fs.join("\n");
          if (this.sentDumps.get(ss) !== Ts) {
            this.sentDumps.set(ss, Ts);
            for (const Qs of fs) this.add(`[dump:${ss}] ${Qs}`)
          }
        }
      }
      stopAt(ss, Qs) {
        this.stopped = !0, this.queue.length = 0;
        const fs = "page" === ss ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === ss) {
          if (Qs.capSent) return;
          Qs.capSent = !0
        } else if (!this.dayFits(Qs, 1, as(fs))) return;
        this.sendCharged(Qs, fs, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(ss, Qs, fs) {
        return ss.lines + Qs <= this.claim.perClientLines && ss.bytes + fs <= this.dayBytes()
      }
      readDays() {
        var ss;
        return null !== (ss = this.deps.storage.getItem(Ts)) && void 0 !== ss ? ss : {}
      }
      readDay() {
        const ss = new Date(this.deps.now()).toISOString().slice(0, 10),
          Qs = this.readDays()[this.claim.claimId];
        return (null === Qs || void 0 === Qs ? void 0 : Qs.day) === ss ? Qs : {
          day: ss,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(ss) {
        const Qs = Object.fromEntries(Object.entries(this.readDays()).filter((Qs => {
          let [, fs] = Qs;
          return fs.day === ss.day
        })));
        return Qs[this.claim.claimId] = ss, this.deps.storage.setItem(Ts, Qs)
      }
      sendCharged(ss, Qs, fs, Ts) {
        const ws = as(Qs);
        return ss.lines += fs, ss.bytes += ws, this.writeDay(ss) ? (this.pageLines += fs, this.pageBytes += ws, this.lastSentMs = this.deps.now(), this.deps.send(Qs, {
          diag_kind: Ts
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);