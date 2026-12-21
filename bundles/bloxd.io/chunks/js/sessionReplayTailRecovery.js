export const id = 77;
export const ids = [77];
export const modules = {
  42785: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      recoverReplayTails: () => Jk
    });
    var rk = jk(42673),
      Yk = jk(39),
      Qk = jk(42653),
      wk = jk(42631),
      Tk = jk(42668),
      ck = jk(1556);
    const yk = 35e3;
    async function Uk(kk, Rk, jk) {
      const rk = {
          token: kk.token,
          sequence: Rk
        },
        Yk = (0, ck.v)(yk),
        Qk = void 0 === jk ? Yk : (0, ck.n)([jk, Yk]);
      let wk = !1;
      try {
        const Rk = await fetch(kk.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(rk),
          signal: Qk
        });
        if (503 === Rk.status) {
          const {
            reason: kk
          } = await Rk.json();
          wk = "release_retrying" === kk || "shutting_down" === kk
        }
        if (!Rk.ok) throw new Error(`HTTP ${Rk.status}`);
        const jk = await Rk.json();
        return "stored" === jk.outcome ? jk.stored : null
      } catch (Tk) {
        if (Qk.aborted || wk) throw Tk;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${Rk}; uploading it from the journal.`, Tk), null
      }
    }
    var Ak = jk(42696),
      Ck = jk(42748),
      Ek = jk(7327),
      Gk = jk(42776);
    var Lk = jk(42699);
    async function Dk(kk, Rk, jk) {
      if (!kk.mayStartUpload()) return "retryLater";
      const {
        kind: rk,
        sequence: Yk,
        contentType: Qk
      } = jk;
      let wk;
      try {
        wk = await jk.bytes()
      } catch (Tk) {
        return console.warn(`Session replay couldn't mux late ${rk} segment ${Yk}; skipping it.`, Tk), "refused"
      }
      try {
        const jk = kk.transportFor(Rk),
          Tk = await jk.requestPutUrl({
            uploadToken: Rk.uploadToken,
            kind: rk,
            sequence: Yk,
            contentType: Qk,
            byteLength: wk.byteLength,
            late: !0
          });
        return "rejected" in Tk ? (console.warn(`Session replay late ${rk} segment ${Yk} refused: ${Tk.reason}`), Tk.retryable ? "retryLater" : "refused") : (await jk.put(Tk.uploadUrl, wk, Qk, Tk.ifNoneMatch), "uploaded")
      } catch (Tk) {
        return console.warn(`Session replay late ${rk} segment ${Yk} upload failed; trying again later.`, Tk), "retryLater"
      }
    }
    async function bk(kk, Rk, jk) {
      var rk;
      const Yk = kk.nowMs(),
        Qk = (null !== (rk = jk.domSegments) && void 0 !== rk ? rk : []).filter((kk => kk.endMs <= Yk));
      for (const wk of [...jk.videoSegments, ...jk.telemetrySegments, ...Qk]) jk.endedAtMs = Math.max(jk.endedAtMs, wk.endMs);
      for (const wk of (0, Lk.f)({
          uploadToken: Rk.uploadToken,
          manifest: jk,
          creatorGrants: [],
          late: !0
        })) {
        const jk = await kk.postManifest(Rk, wk);
        if ("uploaded" !== jk) return jk
      }
      return "uploaded"
    }
    var Bk = jk(42790),
      Ik = jk(42801),
      dk = jk(42853),
      lk = jk(42889),
      Sk = jk(42864);
    class qk {
      constructor(kk, Rk, jk, rk, Yk) {
        this.frameDurationS = jk, this.onFragment = Yk, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = Rk, this.lastTimestampUs = Rk;
        const Qk = kk => {
          this.boxes.push(kk)
        };
        this.output = new Bk.b({
          format: new Ik.i({
            fastStart: "fragmented",
            minimumFragmentDuration: rk,
            onFtyp: Qk,
            onMoov: Qk,
            onMoof: Qk,
            onMdat: kk => {
              Qk(kk), this.fragmentDone()
            }
          }),
          target: new dk.e
        }), this.source = new lk.i(kk), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(kk, Rk) {
        const jk = new Uint8Array(kk.byteLength);
        kk.copyTo(jk), this.addData(jk, kk.type, kk.timestamp, Rk)
      }
      addData(kk, Rk, jk, rk) {
        const Yk = new Sk.d(kk, Rk, (jk - this.firstTimestampUs) / 1e6, this.frameDurationS),
          Qk = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, jk), this.pending = this.pending.then((() => (this.addingTimestampUs = jk, this.source.add(Yk, Qk ? {
          decoderConfig: rk
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var kk;
        const Rk = nk(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: Rk,
          endUs: null !== (kk = this.addingTimestampUs) && void 0 !== kk ? kk : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function nk(kk) {
      const Rk = new Uint8Array(kk.reduce(((kk, Rk) => kk + Rk.byteLength), 0));
      let jk = 0;
      for (const rk of kk) Rk.set(rk, jk), jk += rk.byteLength;
      return Rk
    }
    jk(42659);

    function Kk(kk, Rk, jk, rk) {
      const Yk = kk / 1e3 + jk;
      return {
        startMs: Yk,
        endMs: Yk + Rk / 1e3 + 1e3 / rk
      }
    }
    const ak = 2,
      pk = 18e5;

    function zk(kk, Rk) {
      const jk = Rk[Rk.length - 1].timestampUs - kk.firstTimestampUs,
        {
          startMs: rk,
          endMs: Yk
        } = Kk(kk.firstTimestampUs, jk, kk.epochOffsetMs, kk.fps);
      return {
        startMs: Math.round(rk),
        endMs: Math.round(Yk),
        width: kk.width,
        height: kk.height,
        codec: kk.codec
      }
    }
    async function Fk(kk, Rk) {
      const jk = [],
        rk = new qk(kk.containerCodec, kk.firstTimestampUs, 1 / kk.fps, ak, (kk => {
          let {
            bytes: Rk
          } = kk;
          jk.push(Rk)
        }));
      for (const Yk of Rk) rk.addData(Yk.data, Yk.key ? "key" : "delta", Yk.timestampUs, kk.decoderConfig);
      return await rk.finish(), nk(jk).buffer
    }

    function Hk(kk, Rk, jk) {
      var rk;
      const Yk = null === (rk = kk.videoProgress) || void 0 === rk ? void 0 : rk.find((kk => kk.segmentId === Rk));
      return void 0 !== Yk && (null === jk || Yk.partsLanded > jk.partsLanded) ? Yk : jk
    }
    const Zk = 6e5;
    async function tk(kk, Rk) {
      const jk = {
        recordingId: Rk.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (kk.nowMs() > kk.lateUploadUntilMs(Rk) - Zk) return {
        ...jk,
        outcome: "expired"
      };
      const rk = new Set;
      let Yk;
      try {
        Yk = await async function(kk, Rk, jk, rk) {
          const {
            partJoiner: Yk
          } = Rk;
          if (void 0 === Yk) return jk;
          const Qk = kk.nowMs() > Rk.manifest.endedAtMs + pk,
            wk = new Map;
          for (const {
              header: ck,
              sequence: yk,
              progress: Uk
            }
            of jk.video)
            if (null !== yk && null === Hk(Rk, ck.segmentId, Uk)) {
              let Rk;
              try {
                Rk = await kk.releaseJoined(Yk, yk)
              } catch (Tk) {
                if (!Qk) {
                  rk.add(ck.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${yk} in time; uploading it from the journal.`, Tk), Rk = null
              }
              null !== Rk && wk.set(ck.segmentId, Rk)
            } return {
            ...jk,
            joined: wk
          }
        }(kk, Rk, await kk.store.read(Rk), rk)
      } catch (lk) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${Rk.recordingId}; trying again later.`, lk), {
          ...jk,
          outcome: "retryLater"
        }
      }
      const Qk = [],
        wk = {
          ...Rk.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...Yk.dom.length + Yk.domTails.length > 0 ? {
            domSegments: Qk
          } : {}
        },
        Tk = () => wk.videoSegments.length + wk.telemetrySegments.length + Qk.length > 0,
        ck = function(kk, Rk) {
          let jk = kk.video.reduce(((kk, Rk) => {
            let {
              sequence: jk
            } = Rk;
            return null === jk ? kk : Math.max(kk, jk + 1)
          }), Rk.nextVideoSequence);
          return {
            segments: [...kk.video].sort(((kk, Rk) => kk.header.segmentId - Rk.header.segmentId)).map((rk => {
              var Yk, Qk, wk;
              let {
                header: Tk,
                sequence: ck,
                progress: yk,
                chunks: Uk
              } = rk;
              const Ak = Hk(Rk, Tk.segmentId, yk),
                Ck = null === (Yk = kk.joined) || void 0 === Yk ? void 0 : Yk.get(Tk.segmentId),
                Ek = null !== ck && void 0 !== Ck ? {
                  sequence: ck,
                  ...Ck.meta
                } : null !== ck && null !== Ak ? {
                  sequence: ck,
                  ...Ak.meta,
                  startMs: Math.round(Ak.meta.startMs),
                  endMs: Math.round(Ak.meta.endMs),
                  parts: Ak.partsLanded
                } : null,
                Gk = null !== (Qk = null !== (wk = null === Ck || void 0 === Ck ? void 0 : Ck.completeUntilUs) && void 0 !== wk ? wk : null === Ak || void 0 === Ak ? void 0 : Ak.completeUntilUs) && void 0 !== Qk ? Qk : null,
                Lk = function(kk) {
                  const Rk = [...kk].sort(((kk, Rk) => kk.index - Rk.index)),
                    jk = [];
                  for (const rk of Rk) {
                    if (0 === jk.length ? !rk.key : rk.index !== jk[0].index + jk.length) break;
                    jk.push(rk)
                  }
                  return jk
                }(null === Gk ? Uk : Uk.filter((kk => kk.timestampUs >= Gk))),
                Dk = 0 === Lk.length ? null : {
                  sequence: jk++,
                  header: {
                    ...Tk,
                    firstTimestampUs: Lk[0].timestampUs
                  },
                  chunks: Lk
                };
              return {
                segmentId: Tk.segmentId,
                landed: Ek,
                tail: Dk
              }
            })),
            nextSequence: jk
          }
        }(Yk, Rk),
        yk = function(kk, Rk) {
          var jk;
          let rk = kk.dom.reduce(((kk, Rk) => {
            let {
              sequence: jk
            } = Rk;
            return Math.max(kk, jk + 1)
          }), null !== (jk = Rk.nextDomSequence) && void 0 !== jk ? jk : 0);
          const Yk = [...kk.domTails].sort(((kk, Rk) => kk.chunkIndex - Rk.chunkIndex || kk.fromChar - Rk.fromChar)),
            Qk = [];
          for (const wk of Yk) {
            const kk = Qk[Qk.length - 1],
              Rk = (null === kk || void 0 === kk ? void 0 : kk.chunkIndex) === wk.chunkIndex;
            wk.fromChar === (Rk ? kk.text.length : 0) && (Rk ? (kk.text += wk.text, kk.last = wk) : Qk.push({
              chunkIndex: wk.chunkIndex,
              sequence: rk++,
              text: wk.text,
              last: wk
            }))
          }
          return {
            tails: Qk,
            nextSequence: rk
          }
        }(Yk, Rk),
        Uk = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let Ak = !1;
      const Ck = async () => {
        if (0 !== Uk.timelineUuids.length) try {
          await kk.store.forgetSent(Rk, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: Uk.timelineUuids
          })
        } catch (lk) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${Rk.recordingId} from its journal.`, lk)
        }
      }, Ek = async Yk => {
        let Qk = !1;
        if (Tk()) {
          const Tk = await bk(kk, Rk, wk);
          if ("retryLater" === Yk && "uploaded" === Tk) {
            Qk = !0;
            try {
              var Ak;
              const jk = yk.tails.find((kk => {
                  let {
                    chunkIndex: Rk
                  } = kk;
                  return !Uk.domTailChunks.includes(Rk)
                })),
                rk = null !== (Ak = null === jk || void 0 === jk ? void 0 : jk.sequence) && void 0 !== Ak ? Ak : yk.nextSequence;
              await kk.store.forgetSent({
                ...Rk,
                nextVideoSequence: ck.nextSequence,
                nextDomSequence: rk
              }, Uk)
            } catch (lk) {
              console.warn(`Session replay couldn't drop what it sent of ${Rk.recordingId} from its journal.`, lk)
            }
          }
          if ("refused" === Tk && rk.size > 0) return {
            ...jk,
            outcome: "refused"
          }
        }
        return "retryLater" !== Yk || Qk || await Ck(), {
          ...jk,
          outcome: Yk
        }
      };
      for (const {
          segmentId: Gk,
          landed: bk,
          tail: Sk
        }
        of ck.segments)
        if (!rk.has(Gk)) {
          if (null !== bk && wk.videoSegments.push(bk), null !== Sk) {
            const rk = await Dk(kk, Rk, {
              kind: "video",
              sequence: Sk.sequence,
              contentType: "video/mp4",
              bytes: () => kk.mux(Sk.header, Sk.chunks)
            });
            if ("retryLater" === rk) return await Ek(rk);
            "refused" === rk ? Ak = !0 : (wk.videoSegments.push({
              sequence: Sk.sequence,
              ...zk(Sk.header, Sk.chunks)
            }), jk.videoSegments++)
          }
          Uk.videoSegmentIds.push(Gk)
        } const Lk = [...Yk.telemetry].sort(((kk, Rk) => kk.sequence - Rk.sequence));
      for (const Gk of Lk) {
        const rk = Gk.landed ? "uploaded" : await Dk(kk, Rk, {
          kind: "telemetry",
          sequence: Gk.sequence,
          contentType: "application/octet-stream",
          bytes: async () => Gk.bytes
        });
        if ("retryLater" === rk) return await Ek(rk);
        Uk.telemetrySequences.push(Gk.sequence), "refused" !== rk ? (wk.telemetrySegments.push({
          sequence: Gk.sequence,
          startMs: Math.round(Gk.startMs),
          endMs: Math.round(Gk.endMs)
        }), jk.telemetrySegments++) : Ak = !0
      }
      const Bk = [...Yk.dom].sort(((kk, Rk) => kk.sequence - Rk.sequence));
      for (const {
          sequence: Gk,
          chunk: bk,
          bytes: Sk
        }
        of Bk) {
        const rk = null === Sk ? "uploaded" : await Dk(kk, Rk, {
          kind: "dom",
          sequence: Gk,
          contentType: "application/octet-stream",
          bytes: async () => Sk
        });
        if ("retryLater" === rk) return await Ek(rk);
        Uk.domSequences.push(Gk), Qk.push({
          sequence: Gk,
          ...bk
        }), "uploaded" === rk && jk.domSegments++
      }
      for (const {
          chunkIndex: Gk,
          sequence: bk,
          text: Sk,
          last: qk
        }
        of yk.tails) {
        let rk;
        const Yk = await Dk(kk, Rk, {
          kind: "dom",
          sequence: bk,
          contentType: "application/octet-stream",
          bytes: async () => (rk = await kk.packDom(Sk), rk.bytes.buffer)
        });
        if ("retryLater" === Yk) return await Ek(Yk);
        if (Uk.domTailChunks.push(Gk), "refused" === Yk) {
          Ak = !0;
          continue
        }
        const {
          bytes: wk,
          inflatedBytes: Tk
        } = rk, {
          startMs: ck,
          endMs: yk,
          summary: Ck
        } = qk;
        Qk.push({
          sequence: bk,
          startMs: ck,
          endMs: yk,
          byteLength: wk.byteLength,
          summary: {
            ...Ck,
            size: Tk
          }
        }), jk.domSegments++
      }
      const Ik = await async function(kk, Rk, jk, rk) {
        var Yk;
        const Qk = null === (Yk = Rk.endpoints) || void 0 === Yk ? void 0 : Yk.timeline;
        let wk = 0;
        if (void 0 === Qk || 0 === jk.timeline.length) return {
          outcome: "done",
          sentEvents: wk
        };
        const Tk = [...jk.timeline].sort(((kk, Rk) => kk.event.timestampMs - Rk.event.timestampMs)).map((kk => {
            let {
              event: Rk
            } = kk;
            return Rk
          })),
          ck = (0, Gk.h)(Rk.uploadToken, Tk, Qk, kk.nowMs());
        for (const [yk, Uk] of ck.entries()) {
          if (!kk.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: wk
          };
          const Rk = await kk.postTimeline(Qk.url, {
            ...Uk,
            sentAtMs: kk.nowMs()
          });
          if ("retryLater" === Rk) return {
            outcome: Rk,
            sentEvents: wk
          };
          if ("refused" === Rk) {
            for (const {
                uuid: kk
              }
              of ck.slice(yk).flatMap((kk => kk.events))) rk.timelineUuids.push(kk);
            return {
              outcome: "done",
              sentEvents: wk
            }
          }
          for (const {
              uuid: kk
            }
            of Uk.events) rk.timelineUuids.push(kk);
          "uploaded" === Rk && (wk += Uk.events.length)
        }
        return {
          outcome: "done",
          sentEvents: wk
        }
      }(kk, Rk, Yk, Uk);
      if (jk.timelineEvents = Ik.sentEvents, rk.size > 0 || "retryLater" === Ik.outcome) return await Ek("retryLater");
      if (!Tk()) return Ak ? {
        ...jk,
        outcome: "refused"
      } : Ik.sentEvents > 0 ? {
        ...jk,
        outcome: "uploaded"
      } : jk;
      const dk = await bk(kk, Rk, wk);
      return "retryLater" === dk && await Ck(), {
        ...jk,
        outcome: dk
      }
    }
    var Xk = jk(42707),
      xk = jk(42723);
    async function Jk() {
      const kk = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!Ck.e.supported || void 0 === kk) return;
      const Rk = new Ck.e,
        jk = new Xk.d,
        ck = new Qk.e,
        yk = await async function(kk) {
          const Rk = [];
          for (const rk of await kk.store.listRecordings()) {
            let Yk = {
              recordingId: rk.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await kk.withLock(rk.recordingId, (async () => {
                const Rk = (await kk.store.listRecordings()).find((kk => {
                  let {
                    recordingId: Rk
                  } = kk;
                  return Rk === rk.recordingId
                }));
                if (void 0 !== Rk) {
                  try {
                    Yk = await tk(kk, Rk)
                  } catch (jk) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${rk.recordingId}; forgetting it.`, jk), Yk = {
                      ...Yk,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== Yk.outcome && await kk.store.deleteRecording(rk.recordingId)
                } else Yk = {
                  ...Yk,
                  outcome: "nothing"
                }
              }))
            } catch (jk) {
              console.warn(`Session replay couldn't forget ${rk.recordingId}'s journal.`, jk)
            }
            Rk.push(Yk)
          }
          return Rk
        }({
          store: Rk,
          transportFor: kk => {
            var Rk;
            return new xk.c((null !== (Rk = kk.endpoints) && void 0 !== Rk ? Rk : (0, Tk.b)()).segmentUploadUrl, {
              relay: jk.for(kk)
            })
          },
          postManifest: (kk, Rk) => {
            var jk;
            return (0, Ak.d)((null !== (jk = kk.endpoints) && void 0 !== jk ? jk : (0, Tk.b)()).manifestUrl, Rk)
          },
          withLock: async (Rk, jk) => {
            await kk.request((0, Ek.t)(Rk), {
              ifAvailable: !0
            }, (async kk => {
              null !== kk && await jk()
            }))
          },
          postTimeline: Gk.c,
          mux: Fk,
          packDom: kk => ck.pack(kk).catch((() => (0, wk.c)(kk))),
          releaseJoined: Uk,
          nowMs: Date.now,
          lateUploadUntilMs: kk => {
            var Rk;
            return null !== (Rk = kk.lateUploadUntilMs) && void 0 !== Rk ? Rk : kk.expiresAtMs + rk.d
          },
          mayStartUpload: () => !0
        }).finally((() => {
          ck.close()
        }));
      for (const rk of yk) "live" !== rk.outcome && console.info(`Session replay: ${rk.outcome} what an earlier page load left of ${rk.recordingId} (${rk.videoSegments} video, ${rk.telemetrySegments} telemetry, ${rk.domSegments} page recording, ${rk.timelineEvents} timeline events).`);
      0 === (await Rk.listRecordings()).length && Yk.k.removeItem(Ek.n)
    }
  },
  42776: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck,
      e: () => Tk,
      h: () => wk
    });
    var rk = jk(42689),
      Yk = jk(1556);
    const Qk = 3e4;

    function wk(kk, Rk, jk, Yk) {
      const Qk = (0, rk.j)(JSON.stringify({
          uploadToken: kk,
          sentAtMs: Yk,
          events: []
        })),
        wk = [];
      let Tk = [],
        ck = Qk;
      for (const yk of Rk) {
        const Rk = (0, rk.j)(JSON.stringify(yk)) + 1;
        Tk.length > 0 && (Tk.length >= jk.maxEvents || ck + Rk > jk.maxBodyBytes) && (wk.push({
          uploadToken: kk,
          sentAtMs: Yk,
          events: Tk
        }), Tk = [], ck = Qk), Tk.push(yk), ck += Rk
      }
      return Tk.length > 0 && wk.push({
        uploadToken: kk,
        sentAtMs: Yk,
        events: Tk
      }), wk
    }
    async function Tk(kk) {
      if (!kk.ok) return {
        outcome: 408 === kk.status || 429 === kk.status || kk.status >= 500 ? "retryLater" : "dropped"
      };
      const Rk = await kk.json();
      return "rejected" in Rk ? {
        outcome: Rk.retryable ? "retryLater" : "refused",
        reason: Rk.reason
      } : {
        outcome: "sent"
      }
    }
    async function ck(kk, Rk, jk) {
      const rk = (0, Yk.v)(Qk);
      try {
        const Qk = await fetch(kk, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(Rk),
            signal: void 0 === jk ? rk : (0, Yk.n)([rk, jk])
          }),
          {
            outcome: wk,
            reason: ck
          } = await Tk(Qk);
        return "refused" === wk || "dropped" === wk ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==ck&&void 0!==ck?ck:Qk.status}`), wk) : "sent" === wk ? "uploaded" : "retryLater"
      } catch (wk) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", wk), "retryLater"
      }
    }
  },
  42858: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);