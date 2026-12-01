export const id = 68;
export const ids = [68];
export const modules = {
  42560: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      recoverReplayTails: () => Ge
    });
    var Be = Pe(42479),
      fe = Pe(36),
      Ee = Pe(42461),
      Ne = Pe(42436),
      Qe = Pe(42473),
      Fe = Pe(1378);
    const ge = 35e3;
    async function Ue(ee, Me, Pe) {
      const Be = {
          token: ee.token,
          sequence: Me
        },
        fe = (0, Fe.w)(ge),
        Ee = void 0 === Pe ? fe : (0, Fe.n)([Pe, fe]);
      let Ne = !1;
      try {
        const Me = await fetch(ee.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(Be),
          signal: Ee
        });
        if (503 === Me.status) {
          const {
            reason: ee
          } = await Me.json();
          Ne = "release_retrying" === ee || "shutting_down" === ee
        }
        if (!Me.ok) throw new Error(`HTTP ${Me.status}`);
        const Pe = await Me.json();
        return "stored" === Pe.outcome ? Pe.stored : null
      } catch (Qe) {
        if (Ee.aborted || Ne) throw Qe;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${Me}; uploading it from the journal.`, Qe), null
      }
    }
    var Ke = Pe(42489),
      ke = Pe(42531),
      ie = Pe(5732),
      de = Pe(42494);
    async function me(ee, Me, Pe) {
      if (!ee.mayStartUpload()) return "retryLater";
      const {
        kind: Be,
        sequence: fe,
        contentType: Ee
      } = Pe;
      let Ne;
      try {
        Ne = await Pe.bytes()
      } catch (Qe) {
        return console.warn(`Session replay couldn't mux late ${Be} segment ${fe}; skipping it.`, Qe), "refused"
      }
      try {
        const Pe = ee.transportFor(Me),
          Qe = await Pe.requestPutUrl({
            uploadToken: Me.uploadToken,
            kind: Be,
            sequence: fe,
            contentType: Ee,
            byteLength: Ne.byteLength,
            late: !0
          });
        return "rejected" in Qe ? (console.warn(`Session replay late ${Be} segment ${fe} refused: ${Qe.reason}`), Qe.retryable ? "retryLater" : "refused") : (await Pe.put(Qe.uploadUrl, Ne, Ee, Qe.ifNoneMatch), "uploaded")
      } catch (Qe) {
        return console.warn(`Session replay late ${Be} segment ${fe} upload failed; trying again later.`, Qe), "retryLater"
      }
    }
    async function Oe(ee, Me, Pe) {
      var Be;
      const fe = ee.nowMs(),
        Ee = (null !== (Be = Pe.domSegments) && void 0 !== Be ? Be : []).filter((ee => ee.endMs <= fe));
      for (const Ne of [...Pe.videoSegments, ...Pe.telemetrySegments, ...Ee]) Pe.endedAtMs = Math.max(Pe.endedAtMs, Ne.endMs);
      for (const Ne of (0, de.f)({
          uploadToken: Me.uploadToken,
          manifest: Pe,
          creatorGrants: [],
          late: !0
        })) {
        const Pe = await ee.postManifest(Me, Ne);
        if ("uploaded" !== Pe) return Pe
      }
      return "uploaded"
    }
    var Re = Pe(42566),
      ue = Pe(42582),
      Ze = Pe(42631),
      Se = Pe(42658),
      re = Pe(42647);
    class Ie {
      constructor(ee, Me, Pe, Be, fe) {
        this.frameDurationS = Pe, this.onFragment = fe, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = Me, this.lastTimestampUs = Me;
        const Ee = ee => {
          this.boxes.push(ee)
        };
        this.output = new Re.b({
          format: new ue.f({
            fastStart: "fragmented",
            minimumFragmentDuration: Be,
            onFtyp: Ee,
            onMoov: Ee,
            onMoof: Ee,
            onMdat: ee => {
              Ee(ee), this.fragmentDone()
            }
          }),
          target: new Ze.h
        }), this.source = new Se.f(ee), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(ee, Me) {
        const Pe = new Uint8Array(ee.byteLength);
        ee.copyTo(Pe), this.addData(Pe, ee.type, ee.timestamp, Me)
      }
      addData(ee, Me, Pe, Be) {
        const fe = new re.b(ee, Me, (Pe - this.firstTimestampUs) / 1e6, this.frameDurationS),
          Ee = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, Pe), this.pending = this.pending.then((() => (this.addingTimestampUs = Pe, this.source.add(fe, Ee ? {
          decoderConfig: Be
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var ee;
        const Me = De(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: Me,
          endUs: null !== (ee = this.addingTimestampUs) && void 0 !== ee ? ee : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function De(ee) {
      const Me = new Uint8Array(ee.reduce(((ee, Me) => ee + Me.byteLength), 0));
      let Pe = 0;
      for (const Be of ee) Me.set(Be, Pe), Pe += Be.byteLength;
      return Me
    }
    Pe(42466);

    function be(ee, Me, Pe, Be) {
      const fe = ee / 1e3 + Pe;
      return {
        startMs: fe,
        endMs: fe + Me / 1e3 + 1e3 / Be
      }
    }
    const ve = 2,
      ne = 18e5;

    function Ae(ee, Me) {
      const Pe = Me[Me.length - 1].timestampUs - ee.firstTimestampUs,
        {
          startMs: Be,
          endMs: fe
        } = be(ee.firstTimestampUs, Pe, ee.epochOffsetMs, ee.fps);
      return {
        startMs: Math.round(Be),
        endMs: Math.round(fe),
        width: ee.width,
        height: ee.height,
        codec: ee.codec
      }
    }
    async function ae(ee, Me) {
      const Pe = [],
        Be = new Ie(ee.containerCodec, ee.firstTimestampUs, 1 / ee.fps, ve, (ee => {
          let {
            bytes: Me
          } = ee;
          Pe.push(Me)
        }));
      for (const fe of Me) Be.addData(fe.data, fe.key ? "key" : "delta", fe.timestampUs, ee.decoderConfig);
      return await Be.finish(), De(Pe).buffer
    }

    function oe(ee, Me, Pe) {
      var Be;
      const fe = null === (Be = ee.videoProgress) || void 0 === Be ? void 0 : Be.find((ee => ee.segmentId === Me));
      return void 0 !== fe && (null === Pe || fe.partsLanded > Pe.partsLanded) ? fe : Pe
    }
    const we = 6e5;
    async function Je(ee, Me) {
      const Pe = {
        recordingId: Me.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0
      };
      if (ee.nowMs() > ee.lateUploadUntilMs(Me) - we) return {
        ...Pe,
        outcome: "expired"
      };
      const Be = new Set;
      let fe;
      try {
        fe = await async function(ee, Me, Pe, Be) {
          const {
            partJoiner: fe
          } = Me;
          if (void 0 === fe) return Pe;
          const Ee = ee.nowMs() > Me.manifest.endedAtMs + ne,
            Ne = new Map;
          for (const {
              header: Fe,
              sequence: ge,
              progress: Ue
            }
            of Pe.video)
            if (null !== ge && null === oe(Me, Fe.segmentId, Ue)) {
              let Me;
              try {
                Me = await ee.releaseJoined(fe, ge)
              } catch (Qe) {
                if (!Ee) {
                  Be.add(Fe.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${ge} in time; uploading it from the journal.`, Qe), Me = null
              }
              null !== Me && Ne.set(Fe.segmentId, Me)
            } return {
            ...Pe,
            joined: Ne
          }
        }(ee, Me, await ee.store.read(Me), Be)
      } catch (Re) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${Me.recordingId}; trying again later.`, Re), {
          ...Pe,
          outcome: "retryLater"
        }
      }
      const Ee = [],
        Ne = {
          ...Me.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...fe.dom.length + fe.domTails.length > 0 ? {
            domSegments: Ee
          } : {}
        },
        Qe = () => Ne.videoSegments.length + Ne.telemetrySegments.length + Ee.length > 0,
        Fe = function(ee, Me) {
          let Pe = ee.video.reduce(((ee, Me) => {
            let {
              sequence: Pe
            } = Me;
            return null === Pe ? ee : Math.max(ee, Pe + 1)
          }), Me.nextVideoSequence);
          return {
            segments: [...ee.video].sort(((ee, Me) => ee.header.segmentId - Me.header.segmentId)).map((Be => {
              var fe, Ee, Ne;
              let {
                header: Qe,
                sequence: Fe,
                progress: ge,
                chunks: Ue
              } = Be;
              const Ke = oe(Me, Qe.segmentId, ge),
                ke = null === (fe = ee.joined) || void 0 === fe ? void 0 : fe.get(Qe.segmentId),
                ie = null !== Fe && void 0 !== ke ? {
                  sequence: Fe,
                  ...ke.meta
                } : null !== Fe && null !== Ke ? {
                  sequence: Fe,
                  ...Ke.meta,
                  startMs: Math.round(Ke.meta.startMs),
                  endMs: Math.round(Ke.meta.endMs),
                  parts: Ke.partsLanded
                } : null,
                de = null !== (Ee = null !== (Ne = null === ke || void 0 === ke ? void 0 : ke.completeUntilUs) && void 0 !== Ne ? Ne : null === Ke || void 0 === Ke ? void 0 : Ke.completeUntilUs) && void 0 !== Ee ? Ee : null,
                me = function(ee) {
                  const Me = [...ee].sort(((ee, Me) => ee.index - Me.index)),
                    Pe = [];
                  for (const Be of Me) {
                    if (0 === Pe.length ? !Be.key : Be.index !== Pe[0].index + Pe.length) break;
                    Pe.push(Be)
                  }
                  return Pe
                }(null === de ? Ue : Ue.filter((ee => ee.timestampUs >= de))),
                Oe = 0 === me.length ? null : {
                  sequence: Pe++,
                  header: {
                    ...Qe,
                    firstTimestampUs: me[0].timestampUs
                  },
                  chunks: me
                };
              return {
                segmentId: Qe.segmentId,
                landed: ie,
                tail: Oe
              }
            })),
            nextSequence: Pe
          }
        }(fe, Me),
        ge = function(ee, Me) {
          var Pe;
          let Be = ee.dom.reduce(((ee, Me) => {
            let {
              sequence: Pe
            } = Me;
            return Math.max(ee, Pe + 1)
          }), null !== (Pe = Me.nextDomSequence) && void 0 !== Pe ? Pe : 0);
          const fe = [...ee.domTails].sort(((ee, Me) => ee.chunkIndex - Me.chunkIndex || ee.fromChar - Me.fromChar)),
            Ee = [];
          for (const Ne of fe) {
            const ee = Ee[Ee.length - 1],
              Me = (null === ee || void 0 === ee ? void 0 : ee.chunkIndex) === Ne.chunkIndex;
            Ne.fromChar === (Me ? ee.text.length : 0) && (Me ? (ee.text += Ne.text, ee.last = Ne) : Ee.push({
              chunkIndex: Ne.chunkIndex,
              sequence: Be++,
              text: Ne.text,
              last: Ne
            }))
          }
          return {
            tails: Ee,
            nextSequence: Be
          }
        }(fe, Me),
        Ue = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: []
        };
      let Ke = !1;
      const ke = async fe => {
        if (Qe()) {
          const Qe = await Oe(ee, Me, Ne);
          if ("retryLater" === fe && "uploaded" === Qe) try {
            var Ee;
            const Pe = ge.tails.find((ee => {
                let {
                  chunkIndex: Me
                } = ee;
                return !Ue.domTailChunks.includes(Me)
              })),
              Be = null !== (Ee = null === Pe || void 0 === Pe ? void 0 : Pe.sequence) && void 0 !== Ee ? Ee : ge.nextSequence;
            await ee.store.forgetSent({
              ...Me,
              nextVideoSequence: Fe.nextSequence,
              nextDomSequence: Be
            }, Ue)
          } catch (Re) {
            console.warn(`Session replay couldn't drop what it sent of ${Me.recordingId} from its journal.`, Re)
          }
          if ("refused" === Qe && Be.size > 0) return {
            ...Pe,
            outcome: "refused"
          }
        }
        return {
          ...Pe,
          outcome: fe
        }
      };
      for (const {
          segmentId: Oe,
          landed: ue,
          tail: Ze
        }
        of Fe.segments)
        if (!Be.has(Oe)) {
          if (null !== ue && Ne.videoSegments.push(ue), null !== Ze) {
            const Be = await me(ee, Me, {
              kind: "video",
              sequence: Ze.sequence,
              contentType: "video/mp4",
              bytes: () => ee.mux(Ze.header, Ze.chunks)
            });
            if ("retryLater" === Be) return await ke(Be);
            "refused" === Be ? Ke = !0 : (Ne.videoSegments.push({
              sequence: Ze.sequence,
              ...Ae(Ze.header, Ze.chunks)
            }), Pe.videoSegments++)
          }
          Ue.videoSegmentIds.push(Oe)
        } const ie = [...fe.telemetry].sort(((ee, Me) => ee.sequence - Me.sequence));
      for (const Oe of ie) {
        const Be = Oe.landed ? "uploaded" : await me(ee, Me, {
          kind: "telemetry",
          sequence: Oe.sequence,
          contentType: "application/octet-stream",
          bytes: async () => Oe.bytes
        });
        if ("retryLater" === Be) return await ke(Be);
        Ue.telemetrySequences.push(Oe.sequence), "refused" !== Be ? (Ne.telemetrySegments.push({
          sequence: Oe.sequence,
          startMs: Math.round(Oe.startMs),
          endMs: Math.round(Oe.endMs)
        }), Pe.telemetrySegments++) : Ke = !0
      }
      const de = [...fe.dom].sort(((ee, Me) => ee.sequence - Me.sequence));
      for (const {
          sequence: Oe,
          chunk: ue,
          bytes: Ze
        }
        of de) {
        const Be = null === Ze ? "uploaded" : await me(ee, Me, {
          kind: "dom",
          sequence: Oe,
          contentType: "application/octet-stream",
          bytes: async () => Ze
        });
        if ("retryLater" === Be) return await ke(Be);
        Ue.domSequences.push(Oe), Ee.push({
          sequence: Oe,
          ...ue
        }), "uploaded" === Be && Pe.domSegments++
      }
      for (const {
          chunkIndex: Oe,
          sequence: ue,
          text: Ze,
          last: Se
        }
        of ge.tails) {
        let Be;
        const fe = await me(ee, Me, {
          kind: "dom",
          sequence: ue,
          contentType: "application/octet-stream",
          bytes: async () => (Be = await ee.packDom(Ze), Be.bytes.buffer)
        });
        if ("retryLater" === fe) return await ke(fe);
        if (Ue.domTailChunks.push(Oe), "refused" === fe) {
          Ke = !0;
          continue
        }
        const {
          bytes: Ne,
          inflatedBytes: Qe
        } = Be, {
          startMs: Fe,
          endMs: ge,
          summary: ie
        } = Se;
        Ee.push({
          sequence: ue,
          startMs: Fe,
          endMs: ge,
          byteLength: Ne.byteLength,
          summary: {
            ...ie,
            size: Qe
          }
        }), Pe.domSegments++
      }
      return Be.size > 0 ? await ke("retryLater") : Qe() ? {
        ...Pe,
        outcome: await Oe(ee, Me, Ne)
      } : Ke ? {
        ...Pe,
        outcome: "refused"
      } : Pe
    }
    var Xe = Pe(42498),
      le = Pe(42506);
    async function Ge() {
      const ee = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!ke.d.supported || void 0 === ee) return;
      const Me = new ke.d,
        Pe = new Xe.b,
        Fe = new Ee.e,
        ge = await async function(ee) {
          const Me = [];
          for (const Be of await ee.store.listRecordings()) {
            let fe = {
              recordingId: Be.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0
            };
            try {
              await ee.withLock(Be.recordingId, (async () => {
                const Me = (await ee.store.listRecordings()).find((ee => {
                  let {
                    recordingId: Me
                  } = ee;
                  return Me === Be.recordingId
                }));
                if (void 0 !== Me) {
                  try {
                    fe = await Je(ee, Me)
                  } catch (Pe) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${Be.recordingId}; forgetting it.`, Pe), fe = {
                      ...fe,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== fe.outcome && await ee.store.deleteRecording(Be.recordingId)
                } else fe = {
                  ...fe,
                  outcome: "nothing"
                }
              }))
            } catch (Pe) {
              console.warn(`Session replay couldn't forget ${Be.recordingId}'s journal.`, Pe)
            }
            Me.push(fe)
          }
          return Me
        }({
          store: Me,
          transportFor: ee => {
            var Me;
            return new le.g((null !== (Me = ee.endpoints) && void 0 !== Me ? Me : (0, Qe.c)()).segmentUploadUrl, {
              relay: Pe.for(ee)
            })
          },
          postManifest: (ee, Me) => {
            var Pe;
            return (0, Ke.c)((null !== (Pe = ee.endpoints) && void 0 !== Pe ? Pe : (0, Qe.c)()).manifestUrl, Me)
          },
          withLock: async (Me, Pe) => {
            await ee.request((0, ie.u)(Me), {
              ifAvailable: !0
            }, (async ee => {
              null !== ee && await Pe()
            }))
          },
          mux: ae,
          packDom: ee => Fe.pack(ee).catch((() => (0, Ne.e)(ee))),
          releaseJoined: Ue,
          nowMs: Date.now,
          lateUploadUntilMs: ee => {
            var Me;
            return null !== (Me = ee.lateUploadUntilMs) && void 0 !== Me ? Me : ee.expiresAtMs + Be.e
          },
          mayStartUpload: () => !0
        }).finally((() => {
          Fe.close()
        }));
      for (const Be of ge) "live" !== Be.outcome && console.info(`Session replay: ${Be.outcome} what an earlier page load left of ${Be.recordingId} (${Be.videoSegments} video, ${Be.telemetrySegments} telemetry, ${Be.domSegments} page recording).`);
      0 === (await Me.listRecordings()).length && fe.k.removeItem(ie.l)
    }
  },
  42639: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);