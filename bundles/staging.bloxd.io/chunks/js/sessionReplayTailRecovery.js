export const id = 68;
export const ids = [68];
export const modules = {
  42336: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      recoverReplayTails: () => Tr
    });
    var pr = tr(42268),
      sr = tr(50),
      Kr = tr(42246),
      Cr = tr(42229),
      br = tr(42261),
      kr = tr(1344);
    const Sr = 35e3;
    async function Rr(rr, Lr, tr) {
      const pr = {
          token: rr.token,
          sequence: Lr
        },
        sr = (0, kr.u)(Sr),
        Kr = void 0 === tr ? sr : (0, kr.o)([tr, sr]);
      let Cr = !1;
      try {
        const Lr = await fetch(rr.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(pr),
          signal: Kr
        });
        if (503 === Lr.status) {
          const {
            reason: rr
          } = await Lr.json();
          Cr = "release_retrying" === rr || "shutting_down" === rr
        }
        if (!Lr.ok) throw new Error(`HTTP ${Lr.status}`);
        const tr = await Lr.json();
        return "stored" === tr.outcome ? tr.stored : null
      } catch (br) {
        if (Kr.aborted || Cr) throw br;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${Lr}; uploading it from the journal.`, br), null
      }
    }
    var Nr = tr(42275),
      yr = tr(42307),
      qr = tr(5893),
      Br = tr(42277);
    async function ar(rr, Lr, tr) {
      if (!rr.mayStartUpload()) return "retryLater";
      const {
        kind: pr,
        sequence: sr,
        contentType: Kr
      } = tr;
      let Cr;
      try {
        Cr = await tr.bytes()
      } catch (br) {
        return console.warn(`Session replay couldn't mux late ${pr} segment ${sr}; skipping it.`, br), "refused"
      }
      try {
        const tr = rr.transportFor(Lr),
          br = await tr.requestPutUrl({
            uploadToken: Lr.uploadToken,
            kind: pr,
            sequence: sr,
            contentType: Kr,
            byteLength: Cr.byteLength,
            late: !0
          });
        return "rejected" in br ? (console.warn(`Session replay late ${pr} segment ${sr} refused: ${br.reason}`), br.retryable ? "retryLater" : "refused") : (await tr.put(br.uploadUrl, Cr, Kr, br.ifNoneMatch), "uploaded")
      } catch (br) {
        return console.warn(`Session replay late ${pr} segment ${sr} upload failed; trying again later.`, br), "retryLater"
      }
    }
    async function er(rr, Lr, tr) {
      var pr;
      const sr = rr.nowMs(),
        Kr = (null !== (pr = tr.domSegments) && void 0 !== pr ? pr : []).filter((rr => rr.endMs <= sr));
      for (const Cr of [...tr.videoSegments, ...tr.telemetrySegments, ...Kr]) tr.endedAtMs = Math.max(tr.endedAtMs, Cr.endMs);
      for (const Cr of (0, Br.d)({
          uploadToken: Lr.uploadToken,
          manifest: tr,
          creatorGrants: [],
          late: !0
        })) {
        const tr = await rr.postManifest(Lr, Cr);
        if ("uploaded" !== tr) return tr
      }
      return "uploaded"
    }
    var Zr = tr(42340),
      vr = tr(42360),
      wr = tr(42413),
      xr = tr(42441),
      jr = tr(42421);
    class gr {
      constructor(rr, Lr, tr, pr, sr) {
        this.frameDurationS = tr, this.onFragment = sr, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = Lr, this.lastTimestampUs = Lr;
        const Kr = rr => {
          this.boxes.push(rr)
        };
        this.output = new Zr.e({
          format: new vr.h({
            fastStart: "fragmented",
            minimumFragmentDuration: pr,
            onFtyp: Kr,
            onMoov: Kr,
            onMoof: Kr,
            onMdat: rr => {
              Kr(rr), this.fragmentDone()
            }
          }),
          target: new wr.i
        }), this.source = new xr.j(rr), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(rr, Lr) {
        const tr = new Uint8Array(rr.byteLength);
        rr.copyTo(tr), this.addData(tr, rr.type, rr.timestamp, Lr)
      }
      addData(rr, Lr, tr, pr) {
        const sr = new jr.d(rr, Lr, (tr - this.firstTimestampUs) / 1e6, this.frameDurationS),
          Kr = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, tr), this.pending = this.pending.then((() => (this.addingTimestampUs = tr, this.source.add(sr, Kr ? {
          decoderConfig: pr
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var rr;
        const Lr = cr(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: Lr,
          endUs: null !== (rr = this.addingTimestampUs) && void 0 !== rr ? rr : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function cr(rr) {
      const Lr = new Uint8Array(rr.reduce(((rr, Lr) => rr + Lr.byteLength), 0));
      let tr = 0;
      for (const pr of rr) Lr.set(pr, tr), tr += pr.byteLength;
      return Lr
    }
    tr(42252);

    function lr(rr, Lr, tr, pr) {
      const sr = rr / 1e3 + tr;
      return {
        startMs: sr,
        endMs: sr + Lr / 1e3 + 1e3 / pr
      }
    }
    const fr = 2,
      ur = 18e5;

    function Hr(rr, Lr) {
      const tr = Lr[Lr.length - 1].timestampUs - rr.firstTimestampUs,
        {
          startMs: pr,
          endMs: sr
        } = lr(rr.firstTimestampUs, tr, rr.epochOffsetMs, rr.fps);
      return {
        startMs: Math.round(pr),
        endMs: Math.round(sr),
        width: rr.width,
        height: rr.height,
        codec: rr.codec
      }
    }
    async function Er(rr, Lr) {
      const tr = [],
        pr = new gr(rr.containerCodec, rr.firstTimestampUs, 1 / rr.fps, fr, (rr => {
          let {
            bytes: Lr
          } = rr;
          tr.push(Lr)
        }));
      for (const sr of Lr) pr.addData(sr.data, sr.key ? "key" : "delta", sr.timestampUs, rr.decoderConfig);
      return await pr.finish(), cr(tr).buffer
    }

    function Yr(rr, Lr, tr) {
      var pr;
      const sr = null === (pr = rr.videoProgress) || void 0 === pr ? void 0 : pr.find((rr => rr.segmentId === Lr));
      return void 0 !== sr && (null === tr || sr.partsLanded > tr.partsLanded) ? sr : tr
    }
    const Fr = 6e5;
    async function ir(rr, Lr) {
      const tr = {
        recordingId: Lr.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0
      };
      if (rr.nowMs() > rr.lateUploadUntilMs(Lr) - Fr) return {
        ...tr,
        outcome: "expired"
      };
      const pr = new Set;
      let sr;
      try {
        sr = await async function(rr, Lr, tr, pr) {
          const {
            partJoiner: sr
          } = Lr;
          if (void 0 === sr) return tr;
          const Kr = rr.nowMs() > Lr.manifest.endedAtMs + ur,
            Cr = new Map;
          for (const {
              header: kr,
              sequence: Sr,
              progress: Rr
            }
            of tr.video)
            if (null !== Sr && null === Yr(Lr, kr.segmentId, Rr)) {
              let Lr;
              try {
                Lr = await rr.releaseJoined(sr, Sr)
              } catch (br) {
                if (!Kr) {
                  pr.add(kr.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${Sr} in time; uploading it from the journal.`, br), Lr = null
              }
              null !== Lr && Cr.set(kr.segmentId, Lr)
            } return {
            ...tr,
            joined: Cr
          }
        }(rr, Lr, await rr.store.read(Lr), pr)
      } catch (Zr) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${Lr.recordingId}; trying again later.`, Zr), {
          ...tr,
          outcome: "retryLater"
        }
      }
      const Kr = [],
        Cr = {
          ...Lr.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...sr.dom.length + sr.domTails.length > 0 ? {
            domSegments: Kr
          } : {}
        },
        br = () => Cr.videoSegments.length + Cr.telemetrySegments.length + Kr.length > 0,
        kr = function(rr, Lr) {
          let tr = rr.video.reduce(((rr, Lr) => {
            let {
              sequence: tr
            } = Lr;
            return null === tr ? rr : Math.max(rr, tr + 1)
          }), Lr.nextVideoSequence);
          return {
            segments: [...rr.video].sort(((rr, Lr) => rr.header.segmentId - Lr.header.segmentId)).map((pr => {
              var sr, Kr, Cr;
              let {
                header: br,
                sequence: kr,
                progress: Sr,
                chunks: Rr
              } = pr;
              const Nr = Yr(Lr, br.segmentId, Sr),
                yr = null === (sr = rr.joined) || void 0 === sr ? void 0 : sr.get(br.segmentId),
                qr = null !== kr && void 0 !== yr ? {
                  sequence: kr,
                  ...yr.meta
                } : null !== kr && null !== Nr ? {
                  sequence: kr,
                  ...Nr.meta,
                  startMs: Math.round(Nr.meta.startMs),
                  endMs: Math.round(Nr.meta.endMs),
                  parts: Nr.partsLanded
                } : null,
                Br = null !== (Kr = null !== (Cr = null === yr || void 0 === yr ? void 0 : yr.completeUntilUs) && void 0 !== Cr ? Cr : null === Nr || void 0 === Nr ? void 0 : Nr.completeUntilUs) && void 0 !== Kr ? Kr : null,
                ar = function(rr) {
                  const Lr = [...rr].sort(((rr, Lr) => rr.index - Lr.index)),
                    tr = [];
                  for (const pr of Lr) {
                    if (0 === tr.length ? !pr.key : pr.index !== tr[0].index + tr.length) break;
                    tr.push(pr)
                  }
                  return tr
                }(null === Br ? Rr : Rr.filter((rr => rr.timestampUs >= Br))),
                er = 0 === ar.length ? null : {
                  sequence: tr++,
                  header: {
                    ...br,
                    firstTimestampUs: ar[0].timestampUs
                  },
                  chunks: ar
                };
              return {
                segmentId: br.segmentId,
                landed: qr,
                tail: er
              }
            })),
            nextSequence: tr
          }
        }(sr, Lr),
        Sr = function(rr, Lr) {
          var tr;
          let pr = rr.dom.reduce(((rr, Lr) => {
            let {
              sequence: tr
            } = Lr;
            return Math.max(rr, tr + 1)
          }), null !== (tr = Lr.nextDomSequence) && void 0 !== tr ? tr : 0);
          const sr = [...rr.domTails].sort(((rr, Lr) => rr.chunkIndex - Lr.chunkIndex || rr.fromChar - Lr.fromChar)),
            Kr = [];
          for (const Cr of sr) {
            const rr = Kr[Kr.length - 1],
              Lr = (null === rr || void 0 === rr ? void 0 : rr.chunkIndex) === Cr.chunkIndex;
            Cr.fromChar === (Lr ? rr.text.length : 0) && (Lr ? (rr.text += Cr.text, rr.last = Cr) : Kr.push({
              chunkIndex: Cr.chunkIndex,
              sequence: pr++,
              text: Cr.text,
              last: Cr
            }))
          }
          return {
            tails: Kr,
            nextSequence: pr
          }
        }(sr, Lr),
        Rr = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: []
        };
      let Nr = !1;
      const yr = async sr => {
        if (br()) {
          const br = await er(rr, Lr, Cr);
          if ("retryLater" === sr && "uploaded" === br) try {
            var Kr;
            const tr = Sr.tails.find((rr => {
                let {
                  chunkIndex: Lr
                } = rr;
                return !Rr.domTailChunks.includes(Lr)
              })),
              pr = null !== (Kr = null === tr || void 0 === tr ? void 0 : tr.sequence) && void 0 !== Kr ? Kr : Sr.nextSequence;
            await rr.store.forgetSent({
              ...Lr,
              nextVideoSequence: kr.nextSequence,
              nextDomSequence: pr
            }, Rr)
          } catch (Zr) {
            console.warn(`Session replay couldn't drop what it sent of ${Lr.recordingId} from its journal.`, Zr)
          }
          if ("refused" === br && pr.size > 0) return {
            ...tr,
            outcome: "refused"
          }
        }
        return {
          ...tr,
          outcome: sr
        }
      };
      for (const {
          segmentId: er,
          landed: vr,
          tail: wr
        }
        of kr.segments)
        if (!pr.has(er)) {
          if (null !== vr && Cr.videoSegments.push(vr), null !== wr) {
            const pr = await ar(rr, Lr, {
              kind: "video",
              sequence: wr.sequence,
              contentType: "video/mp4",
              bytes: () => rr.mux(wr.header, wr.chunks)
            });
            if ("retryLater" === pr) return await yr(pr);
            "refused" === pr ? Nr = !0 : (Cr.videoSegments.push({
              sequence: wr.sequence,
              ...Hr(wr.header, wr.chunks)
            }), tr.videoSegments++)
          }
          Rr.videoSegmentIds.push(er)
        } const qr = [...sr.telemetry].sort(((rr, Lr) => rr.sequence - Lr.sequence));
      for (const er of qr) {
        const pr = er.landed ? "uploaded" : await ar(rr, Lr, {
          kind: "telemetry",
          sequence: er.sequence,
          contentType: "application/octet-stream",
          bytes: async () => er.bytes
        });
        if ("retryLater" === pr) return await yr(pr);
        Rr.telemetrySequences.push(er.sequence), "refused" !== pr ? (Cr.telemetrySegments.push({
          sequence: er.sequence,
          startMs: Math.round(er.startMs),
          endMs: Math.round(er.endMs)
        }), tr.telemetrySegments++) : Nr = !0
      }
      const Br = [...sr.dom].sort(((rr, Lr) => rr.sequence - Lr.sequence));
      for (const {
          sequence: er,
          chunk: vr,
          bytes: wr
        }
        of Br) {
        const pr = null === wr ? "uploaded" : await ar(rr, Lr, {
          kind: "dom",
          sequence: er,
          contentType: "application/octet-stream",
          bytes: async () => wr
        });
        if ("retryLater" === pr) return await yr(pr);
        Rr.domSequences.push(er), Kr.push({
          sequence: er,
          ...vr
        }), "uploaded" === pr && tr.domSegments++
      }
      for (const {
          chunkIndex: er,
          sequence: vr,
          text: wr,
          last: xr
        }
        of Sr.tails) {
        let pr;
        const sr = await ar(rr, Lr, {
          kind: "dom",
          sequence: vr,
          contentType: "application/octet-stream",
          bytes: async () => (pr = await rr.packDom(wr), pr.bytes.buffer)
        });
        if ("retryLater" === sr) return await yr(sr);
        if (Rr.domTailChunks.push(er), "refused" === sr) {
          Nr = !0;
          continue
        }
        const {
          bytes: Cr,
          inflatedBytes: br
        } = pr, {
          startMs: kr,
          endMs: Sr,
          summary: qr
        } = xr;
        Kr.push({
          sequence: vr,
          startMs: kr,
          endMs: Sr,
          byteLength: Cr.byteLength,
          summary: {
            ...qr,
            size: br
          }
        }), tr.domSegments++
      }
      return pr.size > 0 ? await yr("retryLater") : br() ? {
        ...tr,
        outcome: await er(rr, Lr, Cr)
      } : Nr ? {
        ...tr,
        outcome: "refused"
      } : tr
    }
    var nr = tr(42285),
      Dr = tr(42297);
    async function Tr() {
      const rr = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!yr.b.supported || void 0 === rr) return;
      const Lr = new yr.b,
        tr = new nr.e,
        kr = new Kr.d,
        Sr = await async function(rr) {
          const Lr = [];
          for (const pr of await rr.store.listRecordings()) {
            let sr = {
              recordingId: pr.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0
            };
            try {
              await rr.withLock(pr.recordingId, (async () => {
                const Lr = (await rr.store.listRecordings()).find((rr => {
                  let {
                    recordingId: Lr
                  } = rr;
                  return Lr === pr.recordingId
                }));
                if (void 0 !== Lr) {
                  try {
                    sr = await ir(rr, Lr)
                  } catch (tr) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${pr.recordingId}; forgetting it.`, tr), sr = {
                      ...sr,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== sr.outcome && await rr.store.deleteRecording(pr.recordingId)
                } else sr = {
                  ...sr,
                  outcome: "nothing"
                }
              }))
            } catch (tr) {
              console.warn(`Session replay couldn't forget ${pr.recordingId}'s journal.`, tr)
            }
            Lr.push(sr)
          }
          return Lr
        }({
          store: Lr,
          transportFor: rr => {
            var Lr;
            return new Dr.d((null !== (Lr = rr.endpoints) && void 0 !== Lr ? Lr : (0, br.c)()).segmentUploadUrl, {
              relay: tr.for(rr)
            })
          },
          postManifest: (rr, Lr) => {
            var tr;
            return (0, Nr.d)((null !== (tr = rr.endpoints) && void 0 !== tr ? tr : (0, br.c)()).manifestUrl, Lr)
          },
          withLock: async (Lr, tr) => {
            await rr.request((0, qr.s)(Lr), {
              ifAvailable: !0
            }, (async rr => {
              null !== rr && await tr()
            }))
          },
          mux: Er,
          packDom: rr => kr.pack(rr).catch((() => (0, Cr.e)(rr))),
          releaseJoined: Rr,
          nowMs: Date.now,
          lateUploadUntilMs: rr => {
            var Lr;
            return null !== (Lr = rr.lateUploadUntilMs) && void 0 !== Lr ? Lr : rr.expiresAtMs + pr.f
          },
          mayStartUpload: () => !0
        }).finally((() => {
          kr.close()
        }));
      for (const pr of Sr) "live" !== pr.outcome && console.info(`Session replay: ${pr.outcome} what an earlier page load left of ${pr.recordingId} (${pr.videoSegments} video, ${pr.telemetrySegments} telemetry, ${pr.domSegments} page recording).`);
      0 === (await Lr.listRecordings()).length && sr.h.removeItem(qr.m)
    }
  },
  42416: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);