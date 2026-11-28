export const id = 213;
export const ids = [213];
export const modules = {
  10524: (JJ, ZJ) => {
    ZJ.discordURLBuilder = function(JJ) {
      var ZJ;
      const cJ = (null === (ZJ = null === window || void 0 === window ? void 0 : window.location) || void 0 === ZJ ? void 0 : ZJ.hostname) || "localhost",
        eJ = JJ.hostname.split("."),
        sJ = !JJ.hostname.includes("trycloudflare.com") && !JJ.hostname.includes("discordsays.com") && eJ.length > 2 ? `/${eJ[0]}` : "";
      return JJ.pathname.startsWith("/.proxy") ? `${JJ.protocol}//${cJ}${sJ}${JJ.pathname}${JJ.search}` : `${JJ.protocol}//${cJ}/.proxy/colyseus${sJ}${JJ.pathname}${JJ.search}`
    }
  },
  10520: (JJ, ZJ, cJ) => {
    var eJ, sJ, nJ, WJ, PJ = cJ(10440),
      xJ = cJ(10522),
      FJ = cJ(10488);
    eJ = new WeakMap, sJ = new WeakMap, nJ = new WeakMap, WJ = new WeakMap, ZJ.Auth = class {
      constructor(JJ) {
        this.http = JJ, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, eJ.set(this, !1), sJ.set(this, void 0), nJ.set(this, void 0), WJ.set(this, FJ.createNanoEvents()), xJ.getItem(this.settings.key, (JJ => this.token = JJ))
      }
      set token(JJ) {
        this.http.authToken = JJ
      }
      get token() {
        return this.http.authToken
      }
      onChange(JJ) {
        const ZJ = PJ.__classPrivateFieldGet(this, WJ, "f").on("change", JJ);
        return PJ.__classPrivateFieldGet(this, eJ, "f") || PJ.__classPrivateFieldSet(this, sJ, new Promise(((JJ, ZJ) => {
          this.getUserData().then((JJ => {
            this.emitChange(Object.assign(Object.assign({}, JJ), {
              token: this.token
            }))
          })).catch((JJ => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            JJ()
          }))
        })), "f"), PJ.__classPrivateFieldSet(this, eJ, !0, "f"), ZJ
      }
      getUserData() {
        return PJ.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(JJ, ZJ, cJ) {
        return PJ.__awaiter(this, void 0, void 0, (function*() {
          const eJ = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: JJ,
              password: ZJ,
              options: cJ
            }
          })).data;
          return this.emitChange(eJ), eJ
        }))
      }
      signInWithEmailAndPassword(JJ, ZJ) {
        return PJ.__awaiter(this, void 0, void 0, (function*() {
          const cJ = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: JJ,
              password: ZJ
            }
          })).data;
          return this.emitChange(cJ), cJ
        }))
      }
      signInAnonymously(JJ) {
        return PJ.__awaiter(this, void 0, void 0, (function*() {
          const ZJ = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: JJ
            }
          })).data;
          return this.emitChange(ZJ), ZJ
        }))
      }
      sendPasswordResetEmail(JJ) {
        return PJ.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: JJ
            }
          })).data
        }))
      }
      signInWithProvider(JJ) {
        return PJ.__awaiter(this, arguments, void 0, (function*(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((cJ, eJ) => {
            const sJ = ZJ.width || 480,
              WJ = ZJ.height || 768,
              xJ = this.token ? `?token=${this.token}` : "",
              FJ = `Login with ${JJ[0].toUpperCase()+JJ.substring(1)}`,
              iJ = this.http.client.getHttpEndpoint(`${ZJ.prefix||`${this.settings.path}/provider`}/${JJ}${xJ}`),
              hJ = screen.width / 2 - sJ / 2,
              SJ = screen.height / 2 - WJ / 2;
            PJ.__classPrivateFieldSet(this, nJ, window.open(iJ, FJ, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + sJ + ", height=" + WJ + ", top=" + SJ + ", left=" + hJ), "f");
            const RJ = JJ => {
                void 0 === JJ.data.user && void 0 === JJ.data.token || (clearInterval(CJ), PJ.__classPrivateFieldGet(this, nJ, "f").close(), PJ.__classPrivateFieldSet(this, nJ, void 0, "f"), window.removeEventListener("message", RJ), void 0 !== JJ.data.error ? eJ(JJ.data.error) : (cJ(JJ.data), this.emitChange(JJ.data)))
              },
              CJ = setInterval((() => {
                PJ.__classPrivateFieldGet(this, nJ, "f") && !PJ.__classPrivateFieldGet(this, nJ, "f").closed || (PJ.__classPrivateFieldSet(this, nJ, void 0, "f"), eJ("QJ"), window.removeEventListener("message", RJ))
              }), 200);
            window.addEventListener("message", RJ)
          }))
        }))
      }
      signOut() {
        return PJ.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(JJ) {
        void 0 !== JJ.token && (this.token = JJ.token, null === JJ.token ? xJ.removeItem(this.settings.key) : xJ.setItem(this.settings.key, JJ.token)), PJ.__classPrivateFieldGet(this, WJ, "f").emit("change", JJ)
      }
    }
  },
  10433: (JJ, ZJ, cJ) => {
    var eJ, sJ = cJ(10440),
      nJ = cJ(10445),
      WJ = cJ(10448),
      PJ = cJ(10508),
      xJ = cJ(10520),
      FJ = cJ(10524);
    class iJ extends Error {
      constructor(JJ, ZJ) {
        super(JJ), this.code = ZJ, this.name = "MatchMakeError", Object.setPrototypeOf(this, iJ.prototype)
      }
    }
    const hJ = "undefined" !== typeof window && "undefined" !== typeof(null === (eJ = null === window || void 0 === window ? void 0 : window.location) || void 0 === eJ ? void 0 : eJ.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class SJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hJ,
          ZJ = arguments.length > 1 ? arguments[1] : void 0;
        var cJ, eJ;
        if ("string" === typeof JJ) {
          const ZJ = JJ.startsWith("/") ? new URL(JJ, hJ) : new URL(JJ),
            cJ = "https:" === ZJ.protocol || "wss:" === ZJ.protocol,
            eJ = Number(ZJ.port || (cJ ? 443 : 80));
          this.settings = {
            hostname: ZJ.hostname,
            pathname: ZJ.pathname,
            port: eJ,
            secure: cJ,
            searchParams: ZJ.searchParams.toString() || void 0
          }
        } else void 0 === JJ.port && (JJ.port = JJ.secure ? 443 : 80), void 0 === JJ.pathname && (JJ.pathname = ""), this.settings = JJ;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new PJ.HTTP(this, (null === ZJ || void 0 === ZJ ? void 0 : ZJ.headers) || {}), this.auth = new xJ.Auth(this.http), this.urlBuilder = null === ZJ || void 0 === ZJ ? void 0 : ZJ.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (eJ = null === (cJ = null === window || void 0 === window ? void 0 : window.location) || void 0 === cJ ? void 0 : cJ.hostname) || void 0 === eJ ? void 0 : eJ.includes("discordsays.com")) && (this.urlBuilder = FJ.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(JJ) {
        return sJ.__awaiter(this, arguments, void 0, (function*(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            cJ = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", JJ, ZJ, cJ)
        }))
      }
      create(JJ) {
        return sJ.__awaiter(this, arguments, void 0, (function*(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            cJ = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", JJ, ZJ, cJ)
        }))
      }
      join(JJ) {
        return sJ.__awaiter(this, arguments, void 0, (function*(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            cJ = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", JJ, ZJ, cJ)
        }))
      }
      joinById(JJ) {
        return sJ.__awaiter(this, arguments, void 0, (function*(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            cJ = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", JJ, ZJ, cJ)
        }))
      }
      reconnect(JJ, ZJ) {
        return sJ.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof JJ && "string" === typeof ZJ) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [cJ, eJ] = JJ.split(":");
          if (!cJ || !eJ) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", cJ, {
            reconnectionToken: eJ
          }, ZJ)
        }))
      }
      consumeSeatReservation(JJ, ZJ, cJ) {
        return sJ.__awaiter(this, void 0, void 0, (function*() {
          const eJ = this.createRoom(JJ.room.name, ZJ);
          eJ.roomId = JJ.room.roomId, eJ.sessionId = JJ.sessionId;
          const WJ = {
            sessionId: eJ.sessionId
          };
          JJ.reconnectionToken && (WJ.reconnectionToken = JJ.reconnectionToken);
          const PJ = cJ || eJ;
          return eJ.connect(this.buildEndpoint(JJ.room, WJ, JJ.protocol), JJ.devMode && (() => sJ.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${eJ.roomId}'...`);
            let cJ = 0;
            const nJ = () => sJ.__awaiter(this, void 0, void 0, (function*() {
              cJ++;
              try {
                yield this.consumeSeatReservation(JJ, ZJ, PJ), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${eJ.roomId}'`)
              } catch (sJ) {
                cJ < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${cJ} out of 8)`), setTimeout(nJ, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(nJ, 2e3)
          }))), PJ, JJ, this.http.headers), new Promise(((JJ, ZJ) => {
            const cJ = (JJ, cJ) => ZJ(new nJ.ServerError(JJ, cJ));
            PJ.onError.once(cJ), PJ.onJoin.once((() => {
              PJ.onError.remove(cJ), setTimeout((() => {
                try {
                  const JJ = [85, 117, 234, 34, 168, 75, 206, 104, 132, 71, 112, 106, 82, 168, 228, 182, 49, 12, 225, 52];
                  JJ && PJ.lL(128, new Uint8Array(JJ))
                } catch {}
              }), 3e3), JJ(PJ)
            }))
          }))
        }))
      }
      createMatchMakeRequest(JJ, ZJ) {
        return sJ.__awaiter(this, arguments, void 0, (function*(JJ, ZJ) {
          let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            eJ = arguments.length > 3 ? arguments[3] : void 0,
            sJ = arguments.length > 4 ? arguments[4] : void 0;
          const nJ = (yield this.http.post(`matchmake/${JJ}/${ZJ}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(cJ)
          })).data;
          if (nJ.error) throw new iJ(nJ.error, nJ.code);
          return "reconnect" === JJ && (nJ.reconnectionToken = cJ.reconnectionToken), yield this.consumeSeatReservation(nJ, eJ, sJ)
        }))
      }
      createRoom(JJ, ZJ) {
        return new WJ.GS(JJ, ZJ)
      }
      buildEndpoint(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          eJ = this.settings.searchParams || "";
        this.http.authToken && (ZJ._authToken = this.http.authToken);
        for (const WJ in ZJ) ZJ.hasOwnProperty(WJ) && (eJ += (eJ ? "&" : "") + `${WJ}=${ZJ[WJ]}`);
        "h3" === cJ && (cJ = "http");
        let sJ = this.settings.secure ? `${cJ}s://` : `${cJ}://`;
        JJ.publicAddress ? sJ += `${JJ.publicAddress}` : sJ += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const nJ = `${sJ}/${JJ.processId}/${JJ.roomId}?${eJ}`;
        return this.urlBuilder ? this.urlBuilder(new URL(nJ)) : nJ
      }
      getHttpEndpoint() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const ZJ = JJ.startsWith("/") ? JJ : `/${JJ}`;
        let cJ = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${ZJ}`;
        return this.settings.searchParams && (cJ += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(cJ)) : cJ
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    SJ.VERSION = "0.16.22", ZJ.Client = SJ, ZJ.MatchMakeError = iJ
  },
  10453: (JJ, ZJ, cJ) => {
    var eJ = cJ(10455),
      sJ = cJ(10471);
    ZJ.Connection = class {
      constructor(JJ) {
        if (this.events = {}, "h3" === JJ) this.transport = new eJ.H3TransportTransport(this.events);
        else this.transport = new sJ.WebSocketTransport(this.events)
      }
      connect(JJ, ZJ) {
        this.transport.connect.call(this.transport, JJ, ZJ)
      }
      send(JJ) {
        this.transport.send(JJ)
      }
      sendUnreliable(JJ) {
        this.transport.sendUnreliable(JJ)
      }
      close(JJ, ZJ) {
        this.transport.close(JJ, ZJ)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  10508: (JJ, ZJ, cJ) => {
    var eJ = cJ(10445);

    function sJ(JJ) {
      var ZJ = Object.create(null);
      return JJ && Object.keys(JJ).forEach((function(cJ) {
        if ("default" !== cJ) {
          var eJ = Object.getOwnPropertyDescriptor(JJ, cJ);
          Object.defineProperty(ZJ, cJ, eJ.get ? eJ : {
            enumerable: !0,
            get: function() {
              return JJ[cJ]
            }
          })
        }
      })), ZJ.default = JJ, Object.freeze(ZJ)
    }
    var nJ = sJ(cJ(10513));
    ZJ.HTTP = class {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = JJ, this.headers = ZJ
      }
      get(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", JJ, ZJ)
      }
      post(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", JJ, ZJ)
      }
      del(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", JJ, ZJ)
      }
      put(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", JJ, ZJ)
      }
      request(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return nJ[JJ](this.client.getHttpEndpoint(ZJ), this.getOptions(cJ)).catch((JJ => {
          var ZJ;
          if (JJ.aborted) throw new eJ.AbortError("Request aborted");
          const cJ = JJ.statusCode,
            sJ = (null === (ZJ = JJ.data) || void 0 === ZJ ? void 0 : ZJ.error) || JJ.statusMessage || JJ.message;
          if (!cJ && !sJ) throw JJ;
          throw new eJ.ServerError(cJ, sJ)
        }))
      }
      getOptions(JJ) {
        return JJ.headers = Object.assign({}, this.headers, JJ.headers), this.authToken && (JJ.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (JJ.withCredentials = !0), JJ
      }
    }
  },
  10475: (JJ, ZJ) => {
    var cJ, eJ;
    ZJ.Protocol = void 0, (cJ = ZJ.Protocol || (ZJ.Protocol = {}))[cJ.HANDSHAKE = 9] = "HANDSHAKE", cJ[cJ.JOIN_ROOM = 10] = "JOIN_ROOM", cJ[cJ.ERROR = 11] = "ERROR", cJ[cJ.LEAVE_ROOM = 12] = "LEAVE_ROOM", cJ[cJ.ROOM_DATA = 13] = "ROOM_DATA", cJ[cJ.ROOM_STATE = 14] = "ROOM_STATE", cJ[cJ.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", cJ[cJ.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", cJ[cJ.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", ZJ.ErrorCode = void 0, (eJ = ZJ.ErrorCode || (ZJ.ErrorCode = {}))[eJ.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", eJ[eJ.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", eJ[eJ.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", eJ[eJ.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", eJ[eJ.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", eJ[eJ.AUTH_FAILED = 4215] = "AUTH_FAILED", eJ[eJ.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  10448: (JJ, ZJ, cJ) => {
    var eJ = cJ(10453),
      sJ = cJ(10475),
      nJ = cJ(10480),
      WJ = cJ(10488),
      PJ = cJ(10494),
      xJ = cJ(10464),
      FJ = cJ(10501),
      iJ = cJ(10445),
      hJ = cJ(10504);
    class SJ {
      constructor(JJ, ZJ) {
        this.onStateChange = PJ.createSignal(), this.onError = PJ.createSignal(), this.Jw = PJ.createSignal(), this.onJoin = PJ.createSignal(), this.hasJoined = !1, this.onMessageHandlers = WJ.createNanoEvents(), this.roomId = null, this.name = JJ, this.packr = new hJ.Packr, this.packr.encode(void 0), ZJ && (this.bq = new(nJ.getSerializer("schema")), this.rootSchema = ZJ, this.bq.state = new ZJ), this.onError(((JJ, ZJ) => {
          var cJ;
          return null === (cJ = console.warn) || void 0 === cJ ? void 0 : cJ.call(console, `colyseus.js - onError => (${JJ}) ${ZJ}`)
        })), this.Jw((() => this.Aq()))
      }
      connect(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          sJ = arguments.length > 3 ? arguments[3] : void 0,
          nJ = arguments.length > 4 ? arguments[4] : void 0;
        const WJ = new eJ.Connection(sJ.protocol);
        if (cJ.connection = WJ, WJ.events.onmessage = SJ.prototype.onMessageCallback.bind(cJ), WJ.events.onclose = function(JJ) {
            var eJ;
            if (!cJ.hasJoined) return null === (eJ = console.warn) || void 0 === eJ || eJ.call(console, `Room connection was closed unexpectedly (${JJ.code}): ${JJ.reason}`), void cJ.onError.invoke(JJ.code, JJ.reason);
            JJ.code === iJ.CloseCode.DEVMODE_RESTART && ZJ ? ZJ() : (cJ.Jw.invoke(JJ.code, JJ.reason), cJ.destroy())
          }, WJ.events.onerror = function(JJ) {
            var ZJ;
            null === (ZJ = console.warn) || void 0 === ZJ || ZJ.call(console, `Room, onError (${JJ.code}): ${JJ.reason}`), cJ.onError.invoke(JJ.code, JJ.reason)
          }, "h3" === sJ.protocol) {
          const ZJ = new URL(JJ);
          WJ.connect(ZJ.origin, sJ)
        } else WJ.connect(JJ, nJ)
      }
      leave() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((ZJ => {
          this.Jw((JJ => ZJ(JJ))), this.connection ? JJ ? (this.packr.buffer[0] = sJ.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.Jw.invoke(iJ.CloseCode.CONSENTED)
        }))
      }
      mI(JJ, ZJ) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(JJ), ZJ)
      }
      send(JJ, ZJ) {
        const cJ = {
          offset: 1
        };
        this.packr.buffer[0] = sJ.Protocol.ROOM_DATA, "string" === typeof JJ ? xJ.encode.string(this.packr.buffer, JJ, cJ) : xJ.encode.number(this.packr.buffer, JJ, cJ), this.packr.position = 0;
        const eJ = void 0 !== ZJ ? this.packr.pack(ZJ, 2048 + cJ.offset) : this.packr.buffer.subarray(0, cJ.offset);
        this.connection.send(eJ)
      }
      sendUnreliable(JJ, ZJ) {
        const cJ = {
          offset: 1
        };
        this.packr.buffer[0] = sJ.Protocol.ROOM_DATA, "string" === typeof JJ ? xJ.encode.string(this.packr.buffer, JJ, cJ) : xJ.encode.number(this.packr.buffer, JJ, cJ), this.packr.position = 0;
        const eJ = void 0 !== ZJ ? this.packr.pack(ZJ, 2048 + cJ.offset) : this.packr.buffer.subarray(0, cJ.offset);
        this.connection.sendUnreliable(eJ)
      }
      lL(JJ, ZJ) {
        const cJ = {
          offset: 1
        };
        if (this.packr.buffer[0] = sJ.Protocol.ROOM_DATA_BYTES, "string" === typeof JJ ? xJ.encode.string(this.packr.buffer, JJ, cJ) : xJ.encode.number(this.packr.buffer, JJ, cJ), ZJ.byteLength + cJ.offset > this.packr.buffer.byteLength) {
          const JJ = new Uint8Array(cJ.offset + ZJ.byteLength);
          JJ.set(this.packr.buffer), this.packr.useBuffer(JJ)
        }
        this.packr.buffer.set(ZJ, cJ.offset), this.connection.send(this.packr.buffer.subarray(0, cJ.offset + ZJ.byteLength))
      }
      get state() {
        return this.bq.getState()
      }
      Aq() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.Jw.clear(), this.onMessageHandlers.events = {}, this.bq instanceof FJ.rG && (this.bq.Hh.root.callbacks = {})
      }
      onMessageCallback(JJ) {
        const ZJ = new Uint8Array(JJ.data),
          cJ = {
            offset: 1
          },
          eJ = ZJ[0];
        if (eJ === sJ.Protocol.JOIN_ROOM) {
          const JJ = xJ.decode.utf8Read(ZJ, cJ, ZJ[cJ.offset++]);
          if (this.serializerId = xJ.decode.utf8Read(ZJ, cJ, ZJ[cJ.offset++]), !this.bq) {
            const JJ = nJ.getSerializer(this.serializerId);
            this.bq = new JJ
          }
          ZJ.byteLength > cJ.offset && this.bq.handshake && this.bq.handshake(ZJ, cJ), this.reconnectionToken = `${this.roomId}:${JJ}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = sJ.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (eJ === sJ.Protocol.ERROR) {
          const JJ = xJ.decode.number(ZJ, cJ),
            eJ = xJ.decode.string(ZJ, cJ);
          this.onError.invoke(JJ, eJ)
        } else if (eJ === sJ.Protocol.LEAVE_ROOM) this.leave();
        else if (eJ === sJ.Protocol.ROOM_STATE) this.bq.setState(ZJ, cJ), this.onStateChange.invoke(this.bq.getState());
        else if (eJ === sJ.Protocol.ROOM_STATE_PATCH) this.bq.patch(ZJ, cJ), this.onStateChange.invoke(this.bq.getState());
        else if (eJ === sJ.Protocol.ROOM_DATA) {
          const JJ = xJ.decode.stringCheck(ZJ, cJ) ? xJ.decode.string(ZJ, cJ) : xJ.decode.number(ZJ, cJ),
            eJ = ZJ.byteLength > cJ.offset ? hJ.unpack(ZJ, {
              start: cJ.offset
            }) : void 0;
          this.dispatchMessage(JJ, eJ)
        } else if (eJ === sJ.Protocol.ROOM_DATA_BYTES) {
          const JJ = xJ.decode.stringCheck(ZJ, cJ) ? xJ.decode.string(ZJ, cJ) : xJ.decode.number(ZJ, cJ);
          this.dispatchMessage(JJ, ZJ.subarray(cJ.offset))
        }
      }
      dispatchMessage(JJ, ZJ) {
        var cJ;
        const eJ = this.getMessageHandlerKey(JJ);
        this.onMessageHandlers.events[eJ] ? this.onMessageHandlers.emit(eJ, ZJ) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", JJ, ZJ) : null === (cJ = console.warn) || void 0 === cJ || cJ.call(console, `colyseus.js: onMessage() not registered for type '${JJ}'.`)
      }
      destroy() {
        this.bq && this.bq.teardown()
      }
      getMessageHandlerKey(JJ) {
        switch (typeof JJ) {
          case "string":
            return JJ;
          case "number":
            return `i${JJ}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    ZJ.GS = SJ
  },
  10522: (JJ, ZJ, cJ) => {
    var eJ = cJ(10440);
    let sJ;

    function nJ() {
      if (!sJ) try {
        sJ = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (JJ) {}
      return sJ || "undefined" === typeof globalThis.indexedDB || (sJ = new WJ), sJ || (sJ = {
        cache: {},
        setItem: function(JJ, ZJ) {
          this.cache[JJ] = ZJ
        },
        getItem: function(JJ) {
          this.cache[JJ]
        },
        removeItem: function(JJ) {
          delete this.cache[JJ]
        }
      }), sJ
    }
    class WJ {
      constructor() {
        this.dbPromise = new Promise((JJ => {
          const ZJ = indexedDB.open("_colyseus_storage", 1);
          ZJ.onupgradeneeded = () => ZJ.result.createObjectStore("store"), ZJ.onsuccess = () => JJ(ZJ.result)
        }))
      }
      tx(JJ, ZJ) {
        return eJ.__awaiter(this, void 0, void 0, (function*() {
          const cJ = (yield this.dbPromise).transaction("store", JJ).objectStore("store");
          return ZJ(cJ)
        }))
      }
      setItem(JJ, ZJ) {
        return this.tx("readwrite", (cJ => cJ.put(ZJ, JJ))).then()
      }
      getItem(JJ) {
        return eJ.__awaiter(this, void 0, void 0, (function*() {
          const ZJ = yield this.tx("readonly", (ZJ => ZJ.get(JJ)));
          return new Promise((JJ => {
            ZJ.onsuccess = () => JJ(ZJ.result)
          }))
        }))
      }
      removeItem(JJ) {
        return this.tx("readwrite", (ZJ => ZJ.delete(JJ))).then()
      }
    }
    ZJ.getItem = function(JJ, ZJ) {
      const cJ = nJ().getItem(JJ);
      "undefined" !== typeof Promise && cJ instanceof Promise ? cJ.then((JJ => ZJ(JJ))) : ZJ(cJ)
    }, ZJ.removeItem = function(JJ) {
      nJ().removeItem(JJ)
    }, ZJ.setItem = function(JJ, ZJ) {
      nJ().setItem(JJ, ZJ)
    }
  },
  10488: (JJ, ZJ) => {
    ZJ.createNanoEvents = () => ({
      emit(JJ) {
        let ZJ = this.events[JJ] || [];
        for (var cJ = arguments.length, eJ = new Array(cJ > 1 ? cJ - 1 : 0), sJ = 1; sJ < cJ; sJ++) eJ[sJ - 1] = arguments[sJ];
        for (let nJ = 0, WJ = ZJ.length; nJ < WJ; nJ++) ZJ[nJ](...eJ)
      },
      events: {},
      on(JJ, ZJ) {
        var cJ;
        return (null === (cJ = this.events[JJ]) || void 0 === cJ ? void 0 : cJ.push(ZJ)) || (this.events[JJ] = [ZJ]), () => {
          var cJ;
          this.events[JJ] = null === (cJ = this.events[JJ]) || void 0 === cJ ? void 0 : cJ.filter((JJ => ZJ !== JJ))
        }
      }
    })
  },
  10494: (JJ, ZJ) => {
    class cJ {
      constructor() {
        this.handlers = []
      }
      register(JJ) {
        return this.handlers.push(JJ), this
      }
      invoke() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        this.handlers.forEach((JJ => JJ.apply(this, ZJ)))
      }
      invokeAsync() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        return Promise.all(this.handlers.map((JJ => JJ.apply(this, ZJ))))
      }
      remove(JJ) {
        const ZJ = this.handlers.indexOf(JJ);
        this.handlers[ZJ] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    ZJ.EventEmitter = cJ, ZJ.createSignal = function() {
      const JJ = new cJ;

      function ZJ(ZJ) {
        return JJ.register(ZJ, null === this)
      }
      return ZJ.once = ZJ => {
        const cJ = function() {
          for (var eJ = arguments.length, sJ = new Array(eJ), nJ = 0; nJ < eJ; nJ++) sJ[nJ] = arguments[nJ];
          ZJ.apply(this, sJ), JJ.remove(cJ)
        };
        JJ.register(cJ)
      }, ZJ.remove = ZJ => JJ.remove(ZJ), ZJ.invoke = function() {
        return JJ.invoke(...arguments)
      }, ZJ.invokeAsync = function() {
        return JJ.invokeAsync(...arguments)
      }, ZJ.clear = () => JJ.clear(), ZJ
    }
  },
  10445: (JJ, ZJ) => {
    var cJ;
    ZJ.CloseCode = void 0, (cJ = ZJ.CloseCode || (ZJ.CloseCode = {}))[cJ.CONSENTED = 4e3] = "CONSENTED", cJ[cJ.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class eJ extends Error {
      constructor(JJ, ZJ) {
        super(ZJ), this.name = "ServerError", this.code = JJ
      }
    }
    class sJ extends Error {
      constructor(JJ) {
        super(JJ), this.name = "AbortError"
      }
    }
    ZJ.AbortError = sJ, ZJ.ServerError = eJ
  },
  10422: (JJ, ZJ, cJ) => {
    cJ(10431);
    var eJ = cJ(10433),
      sJ = cJ(10475),
      nJ = cJ(10448),
      WJ = cJ(10520),
      PJ = cJ(10445),
      xJ = cJ(10501),
      FJ = cJ(10533),
      iJ = cJ(10480);
    iJ.registerSerializer("schema", xJ.rG), iJ.registerSerializer("none", FJ.NoneSerializer), ZJ.Client = eJ.Client, ZJ.MatchMakeError = eJ.MatchMakeError, Object.defineProperty(ZJ, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return sJ.ErrorCode
      }
    }), Object.defineProperty(ZJ, "Protocol", {
      enumerable: !0,
      get: function() {
        return sJ.Protocol
      }
    }), ZJ.GS = nJ.GS, ZJ.Auth = WJ.Auth, ZJ.ServerError = PJ.ServerError, ZJ.rG = xJ.rG, ZJ.getStateCallbacks = xJ.getStateCallbacks, ZJ.registerSerializer = iJ.registerSerializer
  },
  10431: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = JJ => null !== JJ && "object" === typeof JJ && JJ.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  10533: (JJ, ZJ) => {
    ZJ.NoneSerializer = class {
      setState(JJ) {}
      getState() {
        return null
      }
      patch(JJ) {}
      teardown() {}
      handshake(JJ) {}
    }
  },
  10501: (JJ, ZJ, cJ) => {
    var eJ = cJ(10464);
    ZJ.rG = class {
      setState(JJ, ZJ) {
        this.Hh.decode(JJ, ZJ)
      }
      getState() {
        return this.state
      }
      patch(JJ, ZJ) {
        return this.Hh.decode(JJ, ZJ)
      }
      teardown() {
        this.Hh.root.clearRefs()
      }
      handshake(JJ, ZJ) {
        this.state ? (eJ.Reflection.decode(JJ, ZJ), this.Hh = new eJ.Decoder(this.state)) : (this.Hh = eJ.Reflection.decode(JJ, ZJ), this.state = this.Hh.state)
      }
    }, ZJ.getStateCallbacks = function(JJ) {
      try {
        return eJ.getDecoderStateCallbacks(JJ.bq.Hh)
      } catch (ZJ) {
        return
      }
    }
  },
  10480: (JJ, ZJ) => {
    const cJ = {};
    ZJ.getSerializer = function(JJ) {
      const ZJ = cJ[JJ];
      if (!ZJ) throw new Error("missing serializer: " + JJ);
      return ZJ
    }, ZJ.registerSerializer = function(JJ, ZJ) {
      cJ[JJ] = ZJ
    }
  },
  10455: (JJ, ZJ, cJ) => {
    var eJ = cJ(10440),
      sJ = cJ(10464);
    ZJ.H3TransportTransport = class {
      constructor(JJ) {
        this.events = JJ, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const cJ = ZJ.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(ZJ.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(JJ, cJ), this.wt.ready.then((JJ => {
          console.log("WebTransport ready!", JJ), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((JJ => {
            this.reader = JJ.value.readable.getReader(), this.writer = JJ.value.writable.getWriter(), this.sendSeatReservation(ZJ.room.roomId, ZJ.sessionId, ZJ.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((JJ => {
            console.error("failed to read incoming stream", JJ), console.error("TODO: close the connection")
          }))
        })).catch((JJ => {
          console.log("WebTransport not ready!", JJ), this._close()
        })), this.wt.closed.then((JJ => {
          console.log("WebTransport closed w/ success", JJ), this.events.onclose({
            code: JJ.closeCode,
            reason: JJ.reason
          })
        })).catch((JJ => {
          console.log("WebTransport closed w/ error", JJ), this.events.onerror(JJ), this.events.onclose({
            code: JJ.closeCode,
            reason: JJ.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(JJ) {
        const ZJ = sJ.encode.number(this.lengthPrefixBuffer, JJ.length, {
            offset: 0
          }),
          cJ = new Uint8Array(ZJ + JJ.length);
        cJ.set(this.lengthPrefixBuffer.subarray(0, ZJ), 0), cJ.set(JJ, ZJ), this.writer.write(cJ)
      }
      sendUnreliable(JJ) {
        const ZJ = sJ.encode.number(this.lengthPrefixBuffer, JJ.length, {
            offset: 0
          }),
          cJ = new Uint8Array(ZJ + JJ.length);
        cJ.set(this.lengthPrefixBuffer.subarray(0, ZJ), 0), cJ.set(JJ, ZJ), this.unreliableWriter.write(cJ)
      }
      close(JJ, ZJ) {
        try {
          this.wt.close({
            closeCode: JJ,
            reason: ZJ
          })
        } catch (cJ) {
          console.error(cJ)
        }
      }
      readIncomingData() {
        return eJ.__awaiter(this, void 0, void 0, (function*() {
          let JJ;
          for (; this.isOpen;) {
            try {
              JJ = yield this.reader.read();
              const ZJ = JJ.value,
                cJ = {
                  offset: 0
                };
              do {
                const JJ = sJ.decode.number(ZJ, cJ);
                this.events.onmessage({
                  data: ZJ.subarray(cJ.offset, cJ.offset + JJ)
                }), cJ.offset += JJ
              } while (cJ.offset < ZJ.length)
            } catch (ZJ) {
              -1 === ZJ.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", ZJ);
              break
            }
            if (JJ.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return eJ.__awaiter(this, void 0, void 0, (function*() {
          let JJ;
          for (; this.isOpen;) {
            try {
              JJ = yield this.unreliableReader.read();
              const ZJ = JJ.value,
                cJ = {
                  offset: 0
                };
              do {
                const JJ = sJ.decode.number(ZJ, cJ);
                this.events.onmessage({
                  data: ZJ.subarray(cJ.offset, cJ.offset + JJ)
                }), cJ.offset += JJ
              } while (cJ.offset < ZJ.length)
            } catch (ZJ) {
              -1 === ZJ.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", ZJ);
              break
            }
            if (JJ.done) break
          }
        }))
      }
      sendSeatReservation(JJ, ZJ, cJ) {
        const eJ = {
            offset: 0
          },
          nJ = [];
        sJ.encode.string(nJ, JJ, eJ), sJ.encode.string(nJ, ZJ, eJ), cJ && sJ.encode.string(nJ, cJ, eJ), this.writer.write(new Uint8Array(nJ).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  10471: (JJ, ZJ, cJ) => {
    var eJ = cJ(10473);
    const sJ = globalThis.WebSocket || eJ;
    ZJ.WebSocketTransport = class {
      constructor(JJ) {
        this.events = JJ
      }
      send(JJ) {
        this.ws.send(JJ)
      }
      sendUnreliable(JJ) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(JJ, ZJ) {
        try {
          this.ws = new sJ(JJ, {
            headers: ZJ,
            protocols: this.protocols
          })
        } catch (cJ) {
          this.ws = new sJ(JJ, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(JJ, ZJ) {
        this.ws.close(JJ, ZJ)
      }
      get isOpen() {
        return this.ws.readyState === sJ.OPEN
      }
    }
  },
  10473: JJ => {
    JJ.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  10513: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      ZJ.headers = JJ.headers || {}, ZJ.statusMessage = JJ.statusText, ZJ.statusCode = JJ.status, ZJ.data = JJ.response
    }

    function sJ(JJ, ZJ, cJ) {
      return new Promise((function(sJ, nJ) {
        cJ = cJ || {};
        var WJ, PJ, xJ, FJ = new XMLHttpRequest,
          iJ = cJ.body,
          hJ = cJ.headers || {};
        for (WJ in cJ.timeout && (FJ.timeout = cJ.timeout), FJ.ontimeout = FJ.onerror = function(JJ) {
            JJ.timeout = "timeout" == JJ.type, nJ(JJ)
          }, FJ.onabort = function(JJ) {
            JJ.aborted = !0, nJ(JJ)
          }, FJ.open(JJ, ZJ.href || ZJ), FJ.onload = function() {
            for (xJ = FJ.getAllResponseHeaders().trim().split(/[\r\n]+/), eJ(FJ, FJ); PJ = xJ.shift();) PJ = PJ.split(": "), FJ.headers[PJ.shift().toLowerCase()] = PJ.join(": ");
            if ((PJ = FJ.headers["content-type"]) && ~PJ.indexOf("application/json")) try {
              FJ.data = JSON.parse(FJ.data, cJ.reviver)
            } catch (JJ) {
              return eJ(FJ, JJ), nJ(JJ)
            }(FJ.status >= 400 ? nJ : sJ)(FJ)
          }, typeof FormData < "u" && iJ instanceof FormData || iJ && "object" == typeof iJ && (hJ["content-type"] = "application/json", iJ = JSON.stringify(iJ)), FJ.withCredentials = !!cJ.withCredentials, hJ) FJ.setRequestHeader(WJ, hJ[WJ]);
        FJ.send(iJ), cJ.signal && cJ.signal.addEventListener("abort", (function() {
          FJ.abort()
        }))
      }))
    }
    cJ.r(ZJ), cJ.d(ZJ, {
      del: () => xJ,
      get: () => nJ,
      patch: () => PJ,
      post: () => WJ,
      put: () => FJ,
      send: () => sJ
    });
    var nJ = sJ.bind(sJ, "GET"),
      WJ = sJ.bind(sJ, "POST"),
      PJ = sJ.bind(sJ, "PATCH"),
      xJ = sJ.bind(sJ, "DELETE"),
      FJ = sJ.bind(sJ, "PUT")
  },
  10504: (JJ, ZJ, cJ) => {
    var eJ, sJ, nJ;
    cJ.r(ZJ), cJ.d(ZJ, {
      ALWAYS: () => rZ,
      C1: () => wJ,
      DECIMAL_FIT: () => fZ,
      DECIMAL_ROUND: () => mZ,
      Decoder: () => xZ,
      Encoder: () => DZ,
      FLOAT32_OPTIONS: () => RZ,
      NEVER: () => BZ,
      Packr: () => kZ,
      RESERVE_START_SPACE: () => TZ,
      RESET_BUFFER_MODE: () => UZ,
      REUSE_BUFFER_MODE: () => XZ,
      Unpackr: () => aJ,
      addExtension: () => OZ,
      clearSource: () => WZ,
      decode: () => SZ,
      decodeIter: () => oZ,
      encode: () => yZ,
      encodeIter: () => Jc,
      isNativeAccelerationEnabled: () => KJ,
      mapsAsObjects: () => cc,
      pack: () => NZ,
      roundFloat32: () => jZ,
      unpack: () => iZ,
      unpackMultiple: () => hZ,
      useRecords: () => Zc
    });
    try {
      eJ = new TextDecoder
    } catch (ec) {}
    var WJ = 0;
    const PJ = [];
    var xJ, FJ, iJ, hJ, SJ, RJ = PJ,
      CJ = 0,
      tJ = {},
      gJ = 0,
      pJ = 0,
      qJ = [],
      jJ = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class IJ {}
    const wJ = new IJ;
    wJ.name = "MessagePack 0xC1";
    var LJ, AJ, bJ, EJ = !1,
      HJ = 2;
    try {
      new Function("")
    } catch (ec) {
      HJ = 1 / 0
    }
    class aJ {
      constructor(JJ) {
        JJ && (!1 === JJ.useRecords && void 0 === JJ.mapsAsObjects && (JJ.mapsAsObjects = !0), JJ.sequential && !1 !== JJ.trusted && (JJ.trusted = !0, JJ.structures || 0 == JJ.useRecords || (JJ.structures = [], JJ.maxSharedStructures || (JJ.maxSharedStructures = 0))), JJ.structures ? JJ.structures.sharedLength = JJ.structures.length : JJ.getStructures && ((JJ.structures = []).uninitialized = !0, JJ.structures.sharedLength = 0), JJ.int64AsNumber && (JJ.int64AsType = "number")), Object.assign(this, JJ)
      }
      unpack(JJ, ZJ) {
        if (sJ) return nZ((() => (WZ(), this ? this.unpack(JJ, ZJ) : aJ.prototype.unpack.call(jJ, JJ, ZJ))));
        JJ.buffer || JJ.constructor !== ArrayBuffer || (JJ = "undefined" !== typeof Buffer ? Buffer.from(JJ) : new Uint8Array(JJ)), "object" === typeof ZJ ? (nJ = ZJ.end || JJ.length, WJ = ZJ.start || 0) : (WJ = 0, nJ = ZJ > -1 ? ZJ : JJ.length), CJ = 0, pJ = 0, FJ = null, RJ = PJ, iJ = null, sJ = JJ;
        try {
          SJ = JJ.dataView || (JJ.dataView = new DataView(JJ.buffer, JJ.byteOffset, JJ.byteLength))
        } catch (ec) {
          if (sJ = null, JJ instanceof Uint8Array) throw ec;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (JJ && "object" == typeof JJ ? JJ.constructor.name : typeof JJ))
        }
        if (this instanceof aJ) {
          if (tJ = this, this.structures) return xJ = this.structures, vJ(ZJ);
          (!xJ || xJ.length > 0) && (xJ = [])
        } else tJ = jJ, (!xJ || xJ.length > 0) && (xJ = []);
        return vJ(ZJ)
      }
      unpackMultiple(JJ, ZJ) {
        let cJ, eJ = 0;
        try {
          EJ = !0;
          let sJ = JJ.length,
            nJ = this ? this.unpack(JJ, sJ) : FZ.unpack(JJ, sJ);
          if (!ZJ) {
            for (cJ = [nJ]; WJ < sJ;) eJ = WJ, cJ.push(vJ());
            return cJ
          }
          if (!1 === ZJ(nJ, eJ, WJ)) return;
          for (; WJ < sJ;)
            if (eJ = WJ, !1 === ZJ(vJ(), eJ, WJ)) return
        } catch (ec) {
          throw ec.lastPosition = eJ, ec.values = cJ, ec
        } finally {
          EJ = !1, WZ()
        }
      }
      _mergeStructures(JJ, ZJ) {
        AJ && (JJ = AJ.call(this, JJ)), JJ = JJ || [], Object.isFrozen(JJ) && (JJ = JJ.map((JJ => JJ.slice(0))));
        for (let cJ = 0, eJ = JJ.length; cJ < eJ; cJ++) {
          let ZJ = JJ[cJ];
          ZJ && (ZJ.isShared = !0, cJ >= 32 && (ZJ.highByte = cJ - 32 >> 5))
        }
        JJ.sharedLength = JJ.length;
        for (let cJ in ZJ || [])
          if (cJ >= 0) {
            let eJ = JJ[cJ],
              sJ = ZJ[cJ];
            sJ && (eJ && ((JJ.restoreStructures || (JJ.restoreStructures = []))[cJ] = eJ), JJ[cJ] = sJ)
          } return this.structures = JJ
      }
      decode(JJ, ZJ) {
        return this.unpack(JJ, ZJ)
      }
    }

    function vJ(JJ) {
      try {
        if (!tJ.trusted && !EJ) {
          let JJ = xJ.sharedLength || 0;
          JJ < xJ.length && (xJ.length = JJ)
        }
        let ZJ;
        if (tJ.randomAccessStructure && sJ[WJ] < 64 && sJ[WJ] >= 32 && LJ ? (ZJ = LJ(sJ, WJ, nJ, tJ), sJ = null, JJ && JJ.lazy || !ZJ || (ZJ = ZJ.toJSON()), WJ = nJ) : ZJ = QJ(), iJ && (WJ = iJ.postBundlePosition, iJ = null), EJ && (xJ.restoreStructures = null), WJ == nJ) xJ && xJ.restoreStructures && zJ(), xJ = null, sJ = null, hJ && (hJ = null);
        else {
          if (WJ > nJ) throw new Error("Unexpected end of MessagePack data");
          if (!EJ) {
            let JJ;
            try {
              JJ = JSON.stringify(ZJ, ((JJ, ZJ) => "bigint" === typeof ZJ ? `${ZJ}n` : ZJ)).slice(0, 100)
            } catch (ec) {
              JJ = "(JSON view not available " + ec + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + JJ)
          }
        }
        return ZJ
      } catch (ec) {
        throw xJ && xJ.restoreStructures && zJ(), WZ(), (ec instanceof RangeError || ec.message.startsWith("Unexpected end of buffer") || WJ > nJ) && (ec.incomplete = !0), ec
      }
    }

    function zJ() {
      for (let JJ in xJ.restoreStructures) xJ[JJ] = xJ.restoreStructures[JJ];
      xJ.restoreStructures = null
    }

    function QJ() {
      let JJ = sJ[WJ++];
      if (JJ < 160) {
        if (JJ < 128) {
          if (JJ < 64) return JJ;
          {
            let ZJ = xJ[63 & JJ] || tJ.getStructures && dJ()[63 & JJ];
            return ZJ ? (ZJ.read || (ZJ.read = GJ(ZJ, 63 & JJ)), ZJ.read()) : JJ
          }
        }
        if (JJ < 144) {
          if (JJ -= 128, tJ.mapsAsObjects) {
            let ZJ = {};
            for (let cJ = 0; cJ < JJ; cJ++) {
              let JJ = TJ();
              "__proto__" === JJ && (JJ = "__proto_"), ZJ[JJ] = QJ()
            }
            return ZJ
          } {
            let ZJ = new Map;
            for (let cJ = 0; cJ < JJ; cJ++) ZJ.set(QJ(), QJ());
            return ZJ
          }
        } {
          JJ -= 144;
          let ZJ = new Array(JJ);
          for (let cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = QJ();
          return tJ.freezeData ? Object.freeze(ZJ) : ZJ
        }
      }
      if (JJ < 192) {
        let ZJ = JJ - 160;
        if (pJ >= WJ) return FJ.slice(WJ - gJ, (WJ += ZJ) - gJ);
        if (0 == pJ && nJ < 140) {
          let JJ = ZJ < 16 ? rJ(ZJ) : BJ(ZJ);
          if (null != JJ) return JJ
        }
        return MJ(ZJ)
      } {
        let ZJ;
        switch (JJ) {
          case 192:
            return null;
          case 193:
            return iJ ? (ZJ = QJ(), ZJ > 0 ? iJ[1].slice(iJ.position1, iJ.position1 += ZJ) : iJ[0].slice(iJ.position0, iJ.position0 -= ZJ)) : wJ;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (ZJ = sJ[WJ++], void 0 === ZJ) throw new Error("Unexpected end of buffer");
            return fJ(ZJ);
          case 197:
            return ZJ = SJ.getUint16(WJ), WJ += 2, fJ(ZJ);
          case 198:
            return ZJ = SJ.getUint32(WJ), WJ += 4, fJ(ZJ);
          case 199:
            return XJ(sJ[WJ++]);
          case 200:
            return ZJ = SJ.getUint16(WJ), WJ += 2, XJ(ZJ);
          case 201:
            return ZJ = SJ.getUint32(WJ), WJ += 4, XJ(ZJ);
          case 202:
            if (ZJ = SJ.getFloat32(WJ), tJ.useFloat32 > 2) {
              let JJ = PZ[(127 & sJ[WJ]) << 1 | sJ[WJ + 1] >> 7];
              return WJ += 4, (JJ * ZJ + (ZJ > 0 ? .5 : -.5) | 0) / JJ
            }
            return WJ += 4, ZJ;
          case 203:
            return ZJ = SJ.getFloat64(WJ), WJ += 8, ZJ;
          case 204:
            return sJ[WJ++];
          case 205:
            return ZJ = SJ.getUint16(WJ), WJ += 2, ZJ;
          case 206:
            return ZJ = SJ.getUint32(WJ), WJ += 4, ZJ;
          case 207:
            return "number" === tJ.int64AsType ? (ZJ = 4294967296 * SJ.getUint32(WJ), ZJ += SJ.getUint32(WJ + 4)) : "string" === tJ.int64AsType ? ZJ = SJ.getBigUint64(WJ).toString() : "auto" === tJ.int64AsType ? (ZJ = SJ.getBigUint64(WJ), ZJ <= BigInt(2) << BigInt(52) && (ZJ = Number(ZJ))) : ZJ = SJ.getBigUint64(WJ), WJ += 8, ZJ;
          case 208:
            return SJ.getInt8(WJ++);
          case 209:
            return ZJ = SJ.getInt16(WJ), WJ += 2, ZJ;
          case 210:
            return ZJ = SJ.getInt32(WJ), WJ += 4, ZJ;
          case 211:
            return "number" === tJ.int64AsType ? (ZJ = 4294967296 * SJ.getInt32(WJ), ZJ += SJ.getUint32(WJ + 4)) : "string" === tJ.int64AsType ? ZJ = SJ.getBigInt64(WJ).toString() : "auto" === tJ.int64AsType ? (ZJ = SJ.getBigInt64(WJ), ZJ >= BigInt(-2) << BigInt(52) && ZJ <= BigInt(2) << BigInt(52) && (ZJ = Number(ZJ))) : ZJ = SJ.getBigInt64(WJ), WJ += 8, ZJ;
          case 212:
            if (ZJ = sJ[WJ++], 114 == ZJ) return JZ(63 & sJ[WJ++]);
            {
              let JJ = qJ[ZJ];
              if (JJ) return JJ.read ? (WJ++, JJ.read(QJ())) : JJ.noBuffer ? (WJ++, JJ()) : JJ(sJ.subarray(WJ, ++WJ));
              throw new Error("Unknown extension " + ZJ)
            }
          case 213:
            return ZJ = sJ[WJ], 114 == ZJ ? (WJ++, JZ(63 & sJ[WJ++], sJ[WJ++])) : XJ(2);
          case 214:
            return XJ(4);
          case 215:
            return XJ(8);
          case 216:
            return XJ(16);
          case 217:
            return ZJ = sJ[WJ++], pJ >= WJ ? FJ.slice(WJ - gJ, (WJ += ZJ) - gJ) : YJ(ZJ);
          case 218:
            return ZJ = SJ.getUint16(WJ), pJ >= (WJ += 2) ? FJ.slice(WJ - gJ, (WJ += ZJ) - gJ) : uJ(ZJ);
          case 219:
            return ZJ = SJ.getUint32(WJ), pJ >= (WJ += 4) ? FJ.slice(WJ - gJ, (WJ += ZJ) - gJ) : OJ(ZJ);
          case 220:
            return ZJ = SJ.getUint16(WJ), WJ += 2, NJ(ZJ);
          case 221:
            return ZJ = SJ.getUint32(WJ), WJ += 4, NJ(ZJ);
          case 222:
            return ZJ = SJ.getUint16(WJ), WJ += 2, yJ(ZJ);
          case 223:
            return ZJ = SJ.getUint32(WJ), WJ += 4, yJ(ZJ);
          default:
            if (JJ >= 224) return JJ - 256;
            if (void 0 === JJ) {
              let JJ = new Error("Unexpected end of MessagePack data");
              throw JJ.incomplete = !0, JJ
            }
            throw new Error("Unknown MessagePack token " + JJ)
        }
      }
    }
    const VJ = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function GJ(JJ, ZJ) {
      function cJ() {
        if (cJ.count++ > HJ) {
          let cJ = JJ.read = new Function("r", "return function(){return " + (tJ.freezeData ? "Object.freeze" : "") + "({" + JJ.map((JJ => "__proto__" === JJ ? "__proto_:r()" : VJ.test(JJ) ? JJ + ":r()" : "[" + JSON.stringify(JJ) + "]:r()")).join(",") + "})}")(QJ);
          return 0 === JJ.highByte && (JJ.read = kJ(ZJ, JJ.read)), cJ()
        }
        let eJ = {};
        for (let ZJ = 0, cJ = JJ.length; ZJ < cJ; ZJ++) {
          let cJ = JJ[ZJ];
          "__proto__" === cJ && (cJ = "__proto_"), eJ[cJ] = QJ()
        }
        return tJ.freezeData ? Object.freeze(eJ) : eJ
      }
      return cJ.count = 0, 0 === JJ.highByte ? kJ(ZJ, cJ) : cJ
    }
    const kJ = (JJ, ZJ) => function() {
      let cJ = sJ[WJ++];
      if (0 === cJ) return ZJ();
      let eJ = JJ < 32 ? -(JJ + (cJ << 5)) : JJ + (cJ << 5),
        nJ = xJ[eJ] || dJ()[eJ];
      if (!nJ) throw new Error("Record id is not defined for " + eJ);
      return nJ.read || (nJ.read = GJ(nJ, JJ)), nJ.read()
    };

    function dJ() {
      let JJ = nZ((() => (sJ = null, tJ.getStructures())));
      return xJ = tJ._mergeStructures(JJ, xJ)
    }
    var MJ = lJ,
      YJ = lJ,
      uJ = lJ,
      OJ = lJ;
    let KJ = !1;

    function lJ(JJ) {
      let ZJ;
      if (JJ < 16 && (ZJ = rJ(JJ))) return ZJ;
      if (JJ > 64 && eJ) return eJ.decode(sJ.subarray(WJ, WJ += JJ));
      const cJ = WJ + JJ,
        nJ = [];
      for (ZJ = ""; WJ < cJ;) {
        const JJ = sJ[WJ++];
        if (0 === (128 & JJ)) nJ.push(JJ);
        else if (192 === (224 & JJ)) {
          const ZJ = 63 & sJ[WJ++];
          nJ.push((31 & JJ) << 6 | ZJ)
        } else if (224 === (240 & JJ)) {
          const ZJ = 63 & sJ[WJ++],
            cJ = 63 & sJ[WJ++];
          nJ.push((31 & JJ) << 12 | ZJ << 6 | cJ)
        } else if (240 === (248 & JJ)) {
          let ZJ = (7 & JJ) << 18 | (63 & sJ[WJ++]) << 12 | (63 & sJ[WJ++]) << 6 | 63 & sJ[WJ++];
          ZJ > 65535 && (ZJ -= 65536, nJ.push(ZJ >>> 10 & 1023 | 55296), ZJ = 56320 | 1023 & ZJ), nJ.push(ZJ)
        } else nJ.push(JJ);
        nJ.length >= 4096 && (ZJ += DJ.apply(String, nJ), nJ.length = 0)
      }
      return nJ.length > 0 && (ZJ += DJ.apply(String, nJ)), ZJ
    }

    function NJ(JJ) {
      let ZJ = new Array(JJ);
      for (let cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = QJ();
      return tJ.freezeData ? Object.freeze(ZJ) : ZJ
    }

    function yJ(JJ) {
      if (tJ.mapsAsObjects) {
        let ZJ = {};
        for (let cJ = 0; cJ < JJ; cJ++) {
          let JJ = TJ();
          "__proto__" === JJ && (JJ = "__proto_"), ZJ[JJ] = QJ()
        }
        return ZJ
      } {
        let ZJ = new Map;
        for (let cJ = 0; cJ < JJ; cJ++) ZJ.set(QJ(), QJ());
        return ZJ
      }
    }
    var DJ = String.fromCharCode;

    function BJ(JJ) {
      let ZJ = WJ,
        cJ = new Array(JJ);
      for (let eJ = 0; eJ < JJ; eJ++) {
        const JJ = sJ[WJ++];
        if ((128 & JJ) > 0) return void(WJ = ZJ);
        cJ[eJ] = JJ
      }
      return DJ.apply(String, cJ)
    }

    function rJ(JJ) {
      if (JJ < 4) {
        if (JJ < 2) {
          if (0 === JJ) return "";
          {
            let JJ = sJ[WJ++];
            return (128 & JJ) > 1 ? void(WJ -= 1) : DJ(JJ)
          }
        } {
          let ZJ = sJ[WJ++],
            cJ = sJ[WJ++];
          if ((128 & ZJ) > 0 || (128 & cJ) > 0) return void(WJ -= 2);
          if (JJ < 3) return DJ(ZJ, cJ);
          let eJ = sJ[WJ++];
          return (128 & eJ) > 0 ? void(WJ -= 3) : DJ(ZJ, cJ, eJ)
        }
      } {
        let ZJ = sJ[WJ++],
          cJ = sJ[WJ++],
          eJ = sJ[WJ++],
          nJ = sJ[WJ++];
        if ((128 & ZJ) > 0 || (128 & cJ) > 0 || (128 & eJ) > 0 || (128 & nJ) > 0) return void(WJ -= 4);
        if (JJ < 6) {
          if (4 === JJ) return DJ(ZJ, cJ, eJ, nJ);
          {
            let JJ = sJ[WJ++];
            return (128 & JJ) > 0 ? void(WJ -= 5) : DJ(ZJ, cJ, eJ, nJ, JJ)
          }
        }
        if (JJ < 8) {
          let PJ = sJ[WJ++],
            xJ = sJ[WJ++];
          if ((128 & PJ) > 0 || (128 & xJ) > 0) return void(WJ -= 6);
          if (JJ < 7) return DJ(ZJ, cJ, eJ, nJ, PJ, xJ);
          let FJ = sJ[WJ++];
          return (128 & FJ) > 0 ? void(WJ -= 7) : DJ(ZJ, cJ, eJ, nJ, PJ, xJ, FJ)
        } {
          let PJ = sJ[WJ++],
            xJ = sJ[WJ++],
            FJ = sJ[WJ++],
            iJ = sJ[WJ++];
          if ((128 & PJ) > 0 || (128 & xJ) > 0 || (128 & FJ) > 0 || (128 & iJ) > 0) return void(WJ -= 8);
          if (JJ < 10) {
            if (8 === JJ) return DJ(ZJ, cJ, eJ, nJ, PJ, xJ, FJ, iJ);
            {
              let JJ = sJ[WJ++];
              return (128 & JJ) > 0 ? void(WJ -= 9) : DJ(ZJ, cJ, eJ, nJ, PJ, xJ, FJ, iJ, JJ)
            }
          }
          if (JJ < 12) {
            let hJ = sJ[WJ++],
              SJ = sJ[WJ++];
            if ((128 & hJ) > 0 || (128 & SJ) > 0) return void(WJ -= 10);
            if (JJ < 11) return DJ(ZJ, cJ, eJ, nJ, PJ, xJ, FJ, iJ, hJ, SJ);
            let RJ = sJ[WJ++];
            return (128 & RJ) > 0 ? void(WJ -= 11) : DJ(ZJ, cJ, eJ, nJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ)
          } {
            let hJ = sJ[WJ++],
              SJ = sJ[WJ++],
              RJ = sJ[WJ++],
              CJ = sJ[WJ++];
            if ((128 & hJ) > 0 || (128 & SJ) > 0 || (128 & RJ) > 0 || (128 & CJ) > 0) return void(WJ -= 12);
            if (JJ < 14) {
              if (12 === JJ) return DJ(ZJ, cJ, eJ, nJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ);
              {
                let JJ = sJ[WJ++];
                return (128 & JJ) > 0 ? void(WJ -= 13) : DJ(ZJ, cJ, eJ, nJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, JJ)
              }
            } {
              let tJ = sJ[WJ++],
                gJ = sJ[WJ++];
              if ((128 & tJ) > 0 || (128 & gJ) > 0) return void(WJ -= 14);
              if (JJ < 15) return DJ(ZJ, cJ, eJ, nJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ);
              let pJ = sJ[WJ++];
              return (128 & pJ) > 0 ? void(WJ -= 15) : DJ(ZJ, cJ, eJ, nJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ, pJ)
            }
          }
        }
      }
    }

    function mJ() {
      let JJ, ZJ = sJ[WJ++];
      if (ZJ < 192) JJ = ZJ - 160;
      else switch (ZJ) {
        case 217:
          JJ = sJ[WJ++];
          break;
        case 218:
          JJ = SJ.getUint16(WJ), WJ += 2;
          break;
        case 219:
          JJ = SJ.getUint32(WJ), WJ += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return lJ(JJ)
    }

    function fJ(JJ) {
      return tJ.copyBuffers ? Uint8Array.prototype.slice.call(sJ, WJ, WJ += JJ) : sJ.subarray(WJ, WJ += JJ)
    }

    function XJ(JJ) {
      let ZJ = sJ[WJ++];
      if (qJ[ZJ]) {
        let cJ;
        return qJ[ZJ](sJ.subarray(WJ, cJ = WJ += JJ), (JJ => {
          WJ = JJ;
          try {
            return QJ()
          } finally {
            WJ = cJ
          }
        }))
      }
      throw new Error("Unknown extension type " + ZJ)
    }
    var UJ = new Array(4096);

    function TJ() {
      let JJ = sJ[WJ++];
      if (!(JJ >= 160 && JJ < 192)) return WJ--, oJ(QJ());
      if (JJ -= 160, pJ >= WJ) return FJ.slice(WJ - gJ, (WJ += JJ) - gJ);
      if (!(0 == pJ && nJ < 180)) return MJ(JJ);
      let ZJ, cJ = 4095 & (JJ << 5 ^ (JJ > 1 ? SJ.getUint16(WJ) : JJ > 0 ? sJ[WJ] : 0)),
        eJ = UJ[cJ],
        PJ = WJ,
        xJ = WJ + JJ - 3,
        iJ = 0;
      if (eJ && eJ.bytes == JJ) {
        for (; PJ < xJ;) {
          if (ZJ = SJ.getUint32(PJ), ZJ != eJ[iJ++]) {
            PJ = 1879048192;
            break
          }
          PJ += 4
        }
        for (xJ += 3; PJ < xJ;)
          if (ZJ = sJ[PJ++], ZJ != eJ[iJ++]) {
            PJ = 1879048192;
            break
          } if (PJ === xJ) return WJ = PJ, eJ.string;
        xJ -= 3, PJ = WJ
      }
      for (eJ = [], UJ[cJ] = eJ, eJ.bytes = JJ; PJ < xJ;) ZJ = SJ.getUint32(PJ), eJ.push(ZJ), PJ += 4;
      for (xJ += 3; PJ < xJ;) ZJ = sJ[PJ++], eJ.push(ZJ);
      let hJ = JJ < 16 ? rJ(JJ) : BJ(JJ);
      return eJ.string = null != hJ ? hJ : MJ(JJ)
    }

    function oJ(JJ) {
      if ("string" === typeof JJ) return JJ;
      if ("number" === typeof JJ || "boolean" === typeof JJ || "bigint" === typeof JJ) return JJ.toString();
      if (null == JJ) return JJ + "";
      if (tJ.allowArraysInMapKeys && Array.isArray(JJ) && JJ.flat().every((JJ => ["string", "number", "boolean", "bigint"].includes(typeof JJ)))) return JJ.flat().toString();
      throw new Error("Invalid property type for record: " + typeof JJ)
    }
    const JZ = (JJ, ZJ) => {
      let cJ = QJ().map(oJ),
        eJ = JJ;
      void 0 !== ZJ && (JJ = JJ < 32 ? -((ZJ << 5) + JJ) : (ZJ << 5) + JJ, cJ.highByte = ZJ);
      let sJ = xJ[JJ];
      return sJ && (sJ.isShared || EJ) && ((xJ.restoreStructures || (xJ.restoreStructures = []))[JJ] = sJ), xJ[JJ] = cJ, cJ.read = GJ(cJ, eJ), cJ.read()
    };
    qJ[0] = () => {}, qJ[0].noBuffer = !0, qJ[66] = JJ => {
      let ZJ = JJ.length,
        cJ = BigInt(128 & JJ[0] ? JJ[0] - 256 : JJ[0]);
      for (let eJ = 1; eJ < ZJ; eJ++) cJ <<= BigInt(8), cJ += BigInt(JJ[eJ]);
      return cJ
    };
    let ZZ = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    qJ[101] = () => {
      let JJ = QJ();
      return (ZZ[JJ[0]] || Error)(JJ[1], {
        cause: JJ[2]
      })
    }, qJ[105] = JJ => {
      if (!1 === tJ.structuredClone) throw new Error("Structured clone extension is disabled");
      let ZJ = SJ.getUint32(WJ - 4);
      hJ || (hJ = new Map);
      let cJ, eJ = sJ[WJ];
      cJ = eJ >= 144 && eJ < 160 || 220 == eJ || 221 == eJ ? [] : {};
      let nJ = {
        target: cJ
      };
      hJ.set(ZJ, nJ);
      let PJ = QJ();
      return nJ.used ? Object.assign(cJ, PJ) : (nJ.target = PJ, PJ)
    }, qJ[112] = JJ => {
      if (!1 === tJ.structuredClone) throw new Error("Structured clone extension is disabled");
      let ZJ = SJ.getUint32(WJ - 4),
        cJ = hJ.get(ZJ);
      return cJ.used = !0, cJ.target
    }, qJ[115] = () => new Set(QJ());
    const cZ = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((JJ => JJ + "Array"));
    let eZ = "object" === typeof globalThis ? globalThis : window;
    qJ[116] = JJ => {
      let ZJ = JJ[0],
        cJ = cZ[ZJ];
      if (!cJ) {
        if (16 === ZJ) {
          let ZJ = new ArrayBuffer(JJ.length - 1);
          return new Uint8Array(ZJ).set(JJ.subarray(1)), ZJ
        }
        throw new Error("Could not find typed array for code " + ZJ)
      }
      return new eZ[cJ](Uint8Array.prototype.slice.call(JJ, 1).buffer)
    }, qJ[120] = () => {
      let JJ = QJ();
      return new RegExp(JJ[0], JJ[1])
    };
    const sZ = [];

    function nZ(JJ) {
      bJ && bJ();
      let ZJ = nJ,
        cJ = WJ,
        eJ = CJ,
        PJ = gJ,
        qJ = pJ,
        jJ = FJ,
        IJ = RJ,
        wJ = hJ,
        LJ = iJ,
        AJ = new Uint8Array(sJ.slice(0, nJ)),
        HJ = xJ,
        aJ = xJ.slice(0, xJ.length),
        vJ = tJ,
        zJ = EJ,
        QJ = JJ();
      return nJ = ZJ, WJ = cJ, CJ = eJ, gJ = PJ, pJ = qJ, FJ = jJ, RJ = IJ, hJ = wJ, iJ = LJ, sJ = AJ, EJ = zJ, (xJ = HJ).splice(0, xJ.length, ...aJ), tJ = vJ, SJ = new DataView(sJ.buffer, sJ.byteOffset, sJ.byteLength), QJ
    }

    function WZ() {
      sJ = null, hJ = null, xJ = null
    }
    qJ[98] = JJ => {
      let ZJ = (JJ[0] << 24) + (JJ[1] << 16) + (JJ[2] << 8) + JJ[3],
        cJ = WJ;
      return WJ += ZJ - JJ.length, iJ = sZ, (iJ = [mJ(), mJ()]).position0 = 0, iJ.position1 = 0, iJ.postBundlePosition = WJ, WJ = cJ, QJ()
    }, qJ[255] = JJ => 4 == JJ.length ? new Date(1e3 * (16777216 * JJ[0] + (JJ[1] << 16) + (JJ[2] << 8) + JJ[3])) : 8 == JJ.length ? new Date(((JJ[0] << 22) + (JJ[1] << 14) + (JJ[2] << 6) + (JJ[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & JJ[3]) + 16777216 * JJ[4] + (JJ[5] << 16) + (JJ[6] << 8) + JJ[7])) : 12 == JJ.length ? new Date(((JJ[0] << 24) + (JJ[1] << 16) + (JJ[2] << 8) + JJ[3]) / 1e6 + 1e3 * ((128 & JJ[4] ? -281474976710656 : 0) + 1099511627776 * JJ[6] + 4294967296 * JJ[7] + 16777216 * JJ[8] + (JJ[9] << 16) + (JJ[10] << 8) + JJ[11])) : new Date("invalid");
    const PZ = new Array(147);
    for (let sc = 0; sc < 256; sc++) PZ[sc] = +("1e" + Math.floor(45.15 - .30103 * sc));
    const xZ = aJ;
    var FZ = new aJ({
      useRecords: !1
    });
    const iZ = FZ.unpack,
      hZ = FZ.unpackMultiple,
      SZ = FZ.unpack,
      RZ = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let CZ, tZ, gZ, pZ = new Float32Array(1),
      qZ = new Uint8Array(pZ.buffer, 0, 4);

    function jZ(JJ) {
      pZ[0] = JJ;
      let ZJ = PZ[(127 & qZ[3]) << 1 | qZ[2] >> 7];
      return (ZJ * JJ + (JJ > 0 ? .5 : -.5) | 0) / ZJ
    }
    try {
      CZ = new TextEncoder
    } catch (ec) {}
    const IZ = "undefined" !== typeof Buffer,
      wZ = IZ ? function(JJ) {
        return Buffer.allocUnsafeSlow(JJ)
      } : Uint8Array,
      LZ = IZ ? Buffer : Uint8Array,
      AZ = IZ ? 4294967296 : 2144337920;
    let bZ, EZ, HZ, aZ, vZ, zZ = 0,
      QZ = null;
    const VZ = /[\u0080-\uFFFF]/,
      GZ = Symbol("record-id");
    class kZ extends aJ {
      constructor(JJ) {
        let ZJ, cJ, eJ, sJ;
        super(JJ), this.offset = 0;
        let nJ = LZ.prototype.utf8Write ? function(JJ, ZJ) {
            return bZ.utf8Write(JJ, ZJ, bZ.byteLength - ZJ)
          } : !(!CZ || !CZ.encodeInto) && function(JJ, ZJ) {
            return CZ.encodeInto(JJ, bZ.subarray(ZJ)).written
          },
          WJ = this;
        JJ || (JJ = {});
        let PJ = JJ && JJ.sequential,
          xJ = JJ.structures || JJ.saveStructures,
          FJ = JJ.maxSharedStructures;
        if (null == FJ && (FJ = xJ ? 32 : 0), FJ > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        JJ.structuredClone && void 0 == JJ.moreTypes && (this.moreTypes = !0);
        let iJ = JJ.maxOwnStructures;
        null == iJ && (iJ = xJ ? 32 : 64), this.structures || 0 == JJ.useRecords || (this.structures = []);
        let hJ = FJ > 32 || iJ + FJ > 64,
          SJ = FJ + 64,
          RJ = FJ + iJ + 64;
        if (RJ > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let CJ = [],
          tJ = 0,
          gJ = 0;
        this.pack = this.encode = function(JJ, nJ) {
          if (bZ || (bZ = new wZ(8192), HZ = bZ.dataView || (bZ.dataView = new DataView(bZ.buffer, 0, 8192)), zZ = 0), aZ = bZ.length - 10, aZ - zZ < 2048 ? (bZ = new wZ(bZ.length), HZ = bZ.dataView || (bZ.dataView = new DataView(bZ.buffer, 0, bZ.length)), aZ = bZ.length - 10, zZ = 0) : zZ = zZ + 7 & 2147483640, ZJ = zZ, nJ & TZ && (zZ += 255 & nJ), sJ = WJ.structuredClone ? new Map : null, WJ.bundleStrings && "string" !== typeof JJ ? (QZ = [], QZ.size = 1 / 0) : QZ = null, eJ = WJ.structures, eJ) {
            eJ.uninitialized && (eJ = WJ._mergeStructures(WJ.getStructures()));
            let JJ = eJ.sharedLength || 0;
            if (JJ > FJ) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + eJ.sharedLength);
            if (!eJ.transitions) {
              eJ.transitions = Object.create(null);
              for (let ZJ = 0; ZJ < JJ; ZJ++) {
                let JJ = eJ[ZJ];
                if (!JJ) continue;
                let cJ, sJ = eJ.transitions;
                for (let ZJ = 0, eJ = JJ.length; ZJ < eJ; ZJ++) {
                  let eJ = JJ[ZJ];
                  cJ = sJ[eJ], cJ || (cJ = sJ[eJ] = Object.create(null)), sJ = cJ
                }
                sJ[GZ] = ZJ + 64
              }
              this.lastNamedStructuresLength = JJ
            }
            PJ || (eJ.nextId = JJ + 64)
          }
          let xJ;
          cJ && (cJ = !1);
          try {
            WJ.randomAccessStructure && JJ && JJ.constructor && JJ.constructor === Object ? aJ(JJ) : jJ(JJ);
            let cJ = QZ;
            if (QZ && uZ(ZJ, jJ, 0), sJ && sJ.idsToInsert) {
              let JJ = sJ.idsToInsert.sort(((JJ, ZJ) => JJ.offset > ZJ.offset ? 1 : -1)),
                eJ = JJ.length,
                nJ = -1;
              for (; cJ && eJ > 0;) {
                let sJ = JJ[--eJ].offset + ZJ;
                sJ < cJ.stringsPosition + ZJ && -1 === nJ && (nJ = 0), sJ > cJ.position + ZJ ? nJ >= 0 && (nJ += 6) : (nJ >= 0 && (HZ.setUint32(cJ.position + ZJ, HZ.getUint32(cJ.position + ZJ) + nJ), nJ = -1), cJ = cJ.previous, eJ++)
              }
              nJ >= 0 && cJ && HZ.setUint32(cJ.position + ZJ, HZ.getUint32(cJ.position + ZJ) + nJ), zZ += 6 * JJ.length, zZ > aZ && bJ(zZ), WJ.offset = zZ;
              let PJ = function(JJ, ZJ) {
                let cJ, eJ = 6 * ZJ.length,
                  sJ = JJ.length - eJ;
                for (; cJ = ZJ.pop();) {
                  let ZJ = cJ.offset,
                    nJ = cJ.id;
                  JJ.copyWithin(ZJ + eJ, ZJ, sJ), eJ -= 6;
                  let WJ = ZJ + eJ;
                  JJ[WJ++] = 214, JJ[WJ++] = 105, JJ[WJ++] = nJ >> 24, JJ[WJ++] = nJ >> 16 & 255, JJ[WJ++] = nJ >> 8 & 255, JJ[WJ++] = 255 & nJ, sJ = ZJ
                }
                return JJ
              }(bZ.subarray(ZJ, zZ), JJ);
              return sJ = null, PJ
            }
            return WJ.offset = zZ, nJ & XZ ? (bZ.start = ZJ, bZ.end = zZ, bZ) : bZ.subarray(ZJ, zZ)
          } catch (ec) {
            throw xJ = ec, ec
          } finally {
            if (eJ && (pJ(), cJ && WJ.saveStructures)) {
              let cJ = eJ.sharedLength || 0,
                sJ = bZ.subarray(ZJ, zZ),
                PJ = KZ(eJ, WJ);
              if (!xJ) return !1 === WJ.saveStructures(PJ, PJ.isCompatible) ? WJ.pack(JJ, nJ) : (WJ.lastNamedStructuresLength = cJ, bZ.length > 1073741824 && (bZ = null), sJ)
            }
            bZ.length > 1073741824 && (bZ = null), nJ & UZ && (zZ = ZJ)
          }
        };
        const pJ = () => {
            gJ < 10 && gJ++;
            let JJ = eJ.sharedLength || 0;
            if (eJ.length > JJ && !PJ && (eJ.length = JJ), tJ > 1e4) eJ.transitions = null, gJ = 0, tJ = 0, CJ.length > 0 && (CJ = []);
            else if (CJ.length > 0 && !PJ) {
              for (let JJ = 0, ZJ = CJ.length; JJ < ZJ; JJ++) CJ[JJ][GZ] = 0;
              CJ = []
            }
          },
          qJ = JJ => {
            var ZJ = JJ.length;
            ZJ < 16 ? bZ[zZ++] = 144 | ZJ : ZJ < 65536 ? (bZ[zZ++] = 220, bZ[zZ++] = ZJ >> 8, bZ[zZ++] = 255 & ZJ) : (bZ[zZ++] = 221, HZ.setUint32(zZ, ZJ), zZ += 4);
            for (let cJ = 0; cJ < ZJ; cJ++) jJ(JJ[cJ])
          },
          jJ = JJ => {
            zZ > aZ && (bZ = bJ(zZ));
            var cJ, eJ = typeof JJ;
            if ("string" === eJ) {
              let eJ, sJ = JJ.length;
              if (QZ && sJ >= 4 && sJ < 4096) {
                if ((QZ.size += sJ) > 21760) {
                  let JJ, cJ, eJ = (QZ[0] ? 3 * QZ[0].length + QZ[1].length : 0) + 10;
                  zZ + eJ > aZ && (bZ = bJ(zZ + eJ)), QZ.position ? (cJ = QZ, bZ[zZ] = 200, zZ += 3, bZ[zZ++] = 98, JJ = zZ - ZJ, zZ += 4, uZ(ZJ, jJ, 0), HZ.setUint16(JJ + ZJ - 3, zZ - ZJ - JJ)) : (bZ[zZ++] = 214, bZ[zZ++] = 98, JJ = zZ - ZJ, zZ += 4), QZ = ["", ""], QZ.previous = cJ, QZ.size = 0, QZ.position = JJ
                }
                let cJ = VZ.test(JJ);
                return QZ[cJ ? 0 : 1] += JJ, bZ[zZ++] = 193, void jJ(cJ ? -sJ : sJ)
              }
              eJ = sJ < 32 ? 1 : sJ < 256 ? 2 : sJ < 65536 ? 3 : 5;
              let WJ = 3 * sJ;
              if (zZ + WJ > aZ && (bZ = bJ(zZ + WJ)), sJ < 64 || !nJ) {
                let ZJ, nJ, WJ, PJ = zZ + eJ;
                for (ZJ = 0; ZJ < sJ; ZJ++) nJ = JJ.charCodeAt(ZJ), nJ < 128 ? bZ[PJ++] = nJ : nJ < 2048 ? (bZ[PJ++] = nJ >> 6 | 192, bZ[PJ++] = 63 & nJ | 128) : 55296 === (64512 & nJ) && 56320 === (64512 & (WJ = JJ.charCodeAt(ZJ + 1))) ? (nJ = 65536 + ((1023 & nJ) << 10) + (1023 & WJ), ZJ++, bZ[PJ++] = nJ >> 18 | 240, bZ[PJ++] = nJ >> 12 & 63 | 128, bZ[PJ++] = nJ >> 6 & 63 | 128, bZ[PJ++] = 63 & nJ | 128) : (bZ[PJ++] = nJ >> 12 | 224, bZ[PJ++] = nJ >> 6 & 63 | 128, bZ[PJ++] = 63 & nJ | 128);
                cJ = PJ - zZ - eJ
              } else cJ = nJ(JJ, zZ + eJ);
              cJ < 32 ? bZ[zZ++] = 160 | cJ : cJ < 256 ? (eJ < 2 && bZ.copyWithin(zZ + 2, zZ + 1, zZ + 1 + cJ), bZ[zZ++] = 217, bZ[zZ++] = cJ) : cJ < 65536 ? (eJ < 3 && bZ.copyWithin(zZ + 3, zZ + 2, zZ + 2 + cJ), bZ[zZ++] = 218, bZ[zZ++] = cJ >> 8, bZ[zZ++] = 255 & cJ) : (eJ < 5 && bZ.copyWithin(zZ + 5, zZ + 3, zZ + 3 + cJ), bZ[zZ++] = 219, HZ.setUint32(zZ, cJ), zZ += 4), zZ += cJ
            } else if ("number" === eJ)
              if (JJ >>> 0 === JJ) JJ < 32 || JJ < 128 && !1 === this.useRecords || JJ < 64 && !this.randomAccessStructure ? bZ[zZ++] = JJ : JJ < 256 ? (bZ[zZ++] = 204, bZ[zZ++] = JJ) : JJ < 65536 ? (bZ[zZ++] = 205, bZ[zZ++] = JJ >> 8, bZ[zZ++] = 255 & JJ) : (bZ[zZ++] = 206, HZ.setUint32(zZ, JJ), zZ += 4);
              else if ((JJ | 0) === JJ) JJ >= -32 ? bZ[zZ++] = 256 + JJ : JJ >= -128 ? (bZ[zZ++] = 208, bZ[zZ++] = JJ + 256) : JJ >= -32768 ? (bZ[zZ++] = 209, HZ.setInt16(zZ, JJ), zZ += 2) : (bZ[zZ++] = 210, HZ.setInt32(zZ, JJ), zZ += 4);
            else {
              let ZJ;
              if ((ZJ = this.useFloat32) > 0 && JJ < 4294967296 && JJ >= -2147483648) {
                let cJ;
                if (bZ[zZ++] = 202, HZ.setFloat32(zZ, JJ), ZJ < 4 || ((cJ = JJ * PZ[(127 & bZ[zZ]) << 1 | bZ[zZ + 1] >> 7]) | 0) === cJ) return void(zZ += 4);
                zZ--
              }
              bZ[zZ++] = 203, HZ.setFloat64(zZ, JJ), zZ += 8
            } else if ("object" === eJ || "function" === eJ)
              if (JJ) {
                if (sJ) {
                  let cJ = sJ.get(JJ);
                  if (cJ) {
                    if (!cJ.id) {
                      let JJ = sJ.idsToInsert || (sJ.idsToInsert = []);
                      cJ.id = JJ.push(cJ)
                    }
                    return bZ[zZ++] = 214, bZ[zZ++] = 112, HZ.setUint32(zZ, cJ.id), void(zZ += 4)
                  }
                  sJ.set(JJ, {
                    offset: zZ - ZJ
                  })
                }
                let nJ = JJ.constructor;
                if (nJ === Object) AJ(JJ);
                else if (nJ === Array) qJ(JJ);
                else if (nJ === Map)
                  if (this.mapAsEmptyObject) bZ[zZ++] = 128;
                  else {
                    (cJ = JJ.size) < 16 ? bZ[zZ++] = 128 | cJ : cJ < 65536 ? (bZ[zZ++] = 222, bZ[zZ++] = cJ >> 8, bZ[zZ++] = 255 & cJ) : (bZ[zZ++] = 223, HZ.setUint32(zZ, cJ), zZ += 4);
                    for (let [ZJ, cJ] of JJ) jJ(ZJ), jJ(cJ)
                  }
                else {
                  for (let ZJ = 0, cJ = tZ.length; ZJ < cJ; ZJ++) {
                    if (JJ instanceof gZ[ZJ]) {
                      let cJ = tZ[ZJ];
                      if (cJ.write) {
                        cJ.type && (bZ[zZ++] = 212, bZ[zZ++] = cJ.type, bZ[zZ++] = 0);
                        let ZJ = cJ.write.call(this, JJ);
                        return void(ZJ === JJ ? Array.isArray(JJ) ? qJ(JJ) : AJ(JJ) : jJ(ZJ))
                      }
                      let eJ, sJ = bZ,
                        nJ = HZ,
                        WJ = zZ;
                      bZ = null;
                      try {
                        eJ = cJ.pack.call(this, JJ, (JJ => (bZ = sJ, sJ = null, zZ += JJ, zZ > aZ && bJ(zZ), {
                          target: bZ,
                          targetView: HZ,
                          position: zZ - JJ
                        })), jJ)
                      } finally {
                        sJ && (bZ = sJ, HZ = nJ, zZ = WJ, aZ = bZ.length - 10)
                      }
                      return void(eJ && (eJ.length + zZ > aZ && bJ(eJ.length + zZ), zZ = YZ(eJ, bZ, zZ, cJ.type)))
                    }
                  }
                  if (Array.isArray(JJ)) qJ(JJ);
                  else {
                    if (JJ.toJSON) {
                      const ZJ = JJ.toJSON();
                      if (ZJ !== JJ) return jJ(ZJ)
                    }
                    if ("function" === eJ) return jJ(this.writeFunction && this.writeFunction(JJ));
                    AJ(JJ)
                  }
                }
              } else bZ[zZ++] = 192;
            else if ("boolean" === eJ) bZ[zZ++] = JJ ? 195 : 194;
            else if ("bigint" === eJ) {
              if (JJ < BigInt(1) << BigInt(63) && JJ >= -(BigInt(1) << BigInt(63))) bZ[zZ++] = 211, HZ.setBigInt64(zZ, JJ);
              else if (JJ < BigInt(1) << BigInt(64) && JJ > 0) bZ[zZ++] = 207, HZ.setBigUint64(zZ, JJ);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return jJ(JJ.toString());
                  if (this.useBigIntExtension && JJ < BigInt(2) ** BigInt(1023) && JJ > -(BigInt(2) ** BigInt(1023))) {
                    bZ[zZ++] = 199, zZ++, bZ[zZ++] = 66;
                    let ZJ, cJ = [];
                    do {
                      let eJ = JJ & BigInt(255);
                      ZJ = (eJ & BigInt(128)) === (JJ < BigInt(0) ? BigInt(128) : BigInt(0)), cJ.push(eJ), JJ >>= BigInt(8)
                    } while (JJ !== BigInt(0) && JJ !== BigInt(-1) || !ZJ);
                    bZ[zZ - 2] = cJ.length;
                    for (let JJ = cJ.length; JJ > 0;) bZ[zZ++] = Number(cJ[--JJ]);
                    return
                  }
                  throw new RangeError(JJ + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                bZ[zZ++] = 203, HZ.setFloat64(zZ, Number(JJ))
              }
              zZ += 8
            } else {
              if ("undefined" !== eJ) throw new Error("Unknown type: " + eJ);
              this.encodeUndefinedAsNil ? bZ[zZ++] = 192 : (bZ[zZ++] = 212, bZ[zZ++] = 0, bZ[zZ++] = 0)
            }
          },
          IJ = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? JJ => {
            let ZJ;
            if (this.skipValues) {
              ZJ = [];
              for (let cJ in JJ) "function" === typeof JJ.hasOwnProperty && !JJ.hasOwnProperty(cJ) || this.skipValues.includes(JJ[cJ]) || ZJ.push(cJ)
            } else ZJ = Object.keys(JJ);
            let cJ, eJ = ZJ.length;
            if (eJ < 16 ? bZ[zZ++] = 128 | eJ : eJ < 65536 ? (bZ[zZ++] = 222, bZ[zZ++] = eJ >> 8, bZ[zZ++] = 255 & eJ) : (bZ[zZ++] = 223, HZ.setUint32(zZ, eJ), zZ += 4), this.coercibleKeyAsNumber)
              for (let sJ = 0; sJ < eJ; sJ++) {
                cJ = ZJ[sJ];
                let eJ = Number(cJ);
                jJ(isNaN(eJ) ? cJ : eJ), jJ(JJ[cJ])
              } else
                for (let sJ = 0; sJ < eJ; sJ++) jJ(cJ = ZJ[sJ]), jJ(JJ[cJ])
          } : JJ => {
            bZ[zZ++] = 222;
            let cJ = zZ - ZJ;
            zZ += 2;
            let eJ = 0;
            for (let ZJ in JJ)("function" !== typeof JJ.hasOwnProperty || JJ.hasOwnProperty(ZJ)) && (jJ(ZJ), jJ(JJ[ZJ]), eJ++);
            if (eJ > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            bZ[cJ++ + ZJ] = eJ >> 8, bZ[cJ + ZJ] = 255 & eJ
          },
          wJ = !1 === this.useRecords ? IJ : JJ.progressiveRecords && !hJ ? JJ => {
            let cJ, sJ, nJ = eJ.transitions || (eJ.transitions = Object.create(null)),
              WJ = zZ++ - ZJ;
            for (let PJ in JJ)
              if ("function" !== typeof JJ.hasOwnProperty || JJ.hasOwnProperty(PJ)) {
                if (cJ = nJ[PJ], cJ) nJ = cJ;
                else {
                  let xJ = Object.keys(JJ),
                    FJ = nJ;
                  nJ = eJ.transitions;
                  let iJ = 0;
                  for (let JJ = 0, ZJ = xJ.length; JJ < ZJ; JJ++) {
                    let ZJ = xJ[JJ];
                    cJ = nJ[ZJ], cJ || (cJ = nJ[ZJ] = Object.create(null), iJ++), nJ = cJ
                  }
                  WJ + ZJ + 1 == zZ ? (zZ--, EJ(nJ, xJ, iJ)) : HJ(nJ, xJ, WJ, iJ), sJ = !0, nJ = FJ[PJ]
                }
                jJ(JJ[PJ])
              } if (!sJ) {
              let cJ = nJ[GZ];
              cJ ? bZ[WJ + ZJ] = cJ : HJ(nJ, Object.keys(JJ), WJ, 0)
            }
          } : JJ => {
            let ZJ, cJ = eJ.transitions || (eJ.transitions = Object.create(null)),
              sJ = 0;
            for (let eJ in JJ)("function" !== typeof JJ.hasOwnProperty || JJ.hasOwnProperty(eJ)) && (ZJ = cJ[eJ], ZJ || (ZJ = cJ[eJ] = Object.create(null), sJ++), cJ = ZJ);
            let nJ = cJ[GZ];
            nJ ? nJ >= 96 && hJ ? (bZ[zZ++] = 96 + (31 & (nJ -= 96)), bZ[zZ++] = nJ >> 5) : bZ[zZ++] = nJ : EJ(cJ, cJ.__keys__ || Object.keys(JJ), sJ);
            for (let eJ in JJ)("function" !== typeof JJ.hasOwnProperty || JJ.hasOwnProperty(eJ)) && jJ(JJ[eJ])
          },
          LJ = "function" == typeof this.useRecords && this.useRecords,
          AJ = LJ ? JJ => {
            LJ(JJ) ? wJ(JJ) : IJ(JJ)
          } : wJ,
          bJ = JJ => {
            let cJ;
            if (JJ > 16777216) {
              if (JJ - ZJ > AZ) throw new Error("Packed buffer would be larger than maximum buffer size");
              cJ = Math.min(AZ, 4096 * Math.round(Math.max((JJ - ZJ) * (JJ > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else cJ = 1 + (Math.max(JJ - ZJ << 2, bZ.length - 1) >> 12) << 12;
            let eJ = new wZ(cJ);
            return HZ = eJ.dataView || (eJ.dataView = new DataView(eJ.buffer, 0, cJ)), JJ = Math.min(JJ, bZ.length), bZ.copy ? bZ.copy(eJ, 0, ZJ, JJ) : eJ.set(bZ.slice(ZJ, JJ)), zZ -= ZJ, ZJ = 0, aZ = eJ.length - 10, bZ = eJ
          },
          EJ = (JJ, ZJ, sJ) => {
            let nJ = eJ.nextId;
            nJ || (nJ = 64), nJ < SJ && this.shouldShareStructure && !this.shouldShareStructure(ZJ) ? (nJ = eJ.nextOwnId, nJ < RJ || (nJ = SJ), eJ.nextOwnId = nJ + 1) : (nJ >= RJ && (nJ = SJ), eJ.nextId = nJ + 1);
            let WJ = ZJ.highByte = nJ >= 96 && hJ ? nJ - 96 >> 5 : -1;
            JJ[GZ] = nJ, JJ.__keys__ = ZJ, eJ[nJ - 64] = ZJ, nJ < SJ ? (ZJ.isShared = !0, eJ.sharedLength = nJ - 63, cJ = !0, WJ >= 0 ? (bZ[zZ++] = 96 + (31 & nJ), bZ[zZ++] = WJ) : bZ[zZ++] = nJ) : (WJ >= 0 ? (bZ[zZ++] = 213, bZ[zZ++] = 114, bZ[zZ++] = 96 + (31 & nJ), bZ[zZ++] = WJ) : (bZ[zZ++] = 212, bZ[zZ++] = 114, bZ[zZ++] = nJ), sJ && (tJ += gJ * sJ), CJ.length >= iJ && (CJ.shift()[GZ] = 0), CJ.push(JJ), jJ(ZJ))
          },
          HJ = (JJ, cJ, eJ, sJ) => {
            let nJ = bZ,
              WJ = zZ,
              PJ = aZ,
              xJ = ZJ;
            bZ = EZ, zZ = 0, ZJ = 0, bZ || (EZ = bZ = new wZ(8192)), aZ = bZ.length - 10, EJ(JJ, cJ, sJ), EZ = bZ;
            let FJ = zZ;
            if (bZ = nJ, zZ = WJ, aZ = PJ, ZJ = xJ, FJ > 1) {
              let JJ = zZ + FJ - 1;
              JJ > aZ && bJ(JJ);
              let cJ = eJ + ZJ;
              bZ.copyWithin(cJ + FJ, cJ + 1, zZ), bZ.set(EZ.slice(0, FJ), cJ), zZ = JJ
            } else bZ[eJ + ZJ] = EZ[0]
          },
          aJ = JJ => {
            let sJ = vZ(JJ, bZ, ZJ, zZ, eJ, bJ, ((JJ, ZJ, eJ) => {
              if (eJ) return cJ = !0;
              zZ = ZJ;
              let sJ = bZ;
              return jJ(JJ), pJ(), sJ !== bZ ? {
                position: zZ,
                targetView: HZ,
                target: bZ
              } : zZ
            }), this);
            if (0 === sJ) return AJ(JJ);
            zZ = sJ
          }
      }
      useBuffer(JJ) {
        bZ = JJ, HZ = bZ.dataView || (bZ.dataView = new DataView(bZ.buffer, bZ.byteOffset, bZ.byteLength)), zZ = 0
      }
      set position(JJ) {
        zZ = JJ
      }
      get position() {
        return zZ
      }
      set buffer(JJ) {
        bZ = JJ
      }
      get buffer() {
        return bZ
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function dZ(JJ, ZJ, cJ, eJ) {
      let sJ = JJ.byteLength;
      if (sJ + 1 < 256) {
        var {
          target: nJ,
          position: WJ
        } = cJ(4 + sJ);
        nJ[WJ++] = 199, nJ[WJ++] = sJ + 1
      } else if (sJ + 1 < 65536) {
        var {
          target: nJ,
          position: WJ
        } = cJ(5 + sJ);
        nJ[WJ++] = 200, nJ[WJ++] = sJ + 1 >> 8, nJ[WJ++] = sJ + 1 & 255
      } else {
        var {
          target: nJ,
          position: WJ,
          targetView: PJ
        } = cJ(7 + sJ);
        nJ[WJ++] = 201, PJ.setUint32(WJ, sJ + 1), WJ += 4
      }
      nJ[WJ++] = 116, nJ[WJ++] = ZJ, JJ.buffer || (JJ = new Uint8Array(JJ)), nJ.set(new Uint8Array(JJ.buffer, JJ.byteOffset, JJ.byteLength), WJ)
    }

    function MZ(JJ, ZJ) {
      let cJ = JJ.byteLength;
      var eJ, sJ;
      if (cJ < 256) {
        var {
          target: eJ,
          position: sJ
        } = ZJ(cJ + 2);
        eJ[sJ++] = 196, eJ[sJ++] = cJ
      } else if (cJ < 65536) {
        var {
          target: eJ,
          position: sJ
        } = ZJ(cJ + 3);
        eJ[sJ++] = 197, eJ[sJ++] = cJ >> 8, eJ[sJ++] = 255 & cJ
      } else {
        var {
          target: eJ,
          position: sJ,
          targetView: nJ
        } = ZJ(cJ + 5);
        eJ[sJ++] = 198, nJ.setUint32(sJ, cJ), sJ += 4
      }
      eJ.set(JJ, sJ)
    }

    function YZ(JJ, ZJ, cJ, eJ) {
      let sJ = JJ.length;
      switch (sJ) {
        case 1:
          ZJ[cJ++] = 212;
          break;
        case 2:
          ZJ[cJ++] = 213;
          break;
        case 4:
          ZJ[cJ++] = 214;
          break;
        case 8:
          ZJ[cJ++] = 215;
          break;
        case 16:
          ZJ[cJ++] = 216;
          break;
        default:
          sJ < 256 ? (ZJ[cJ++] = 199, ZJ[cJ++] = sJ) : sJ < 65536 ? (ZJ[cJ++] = 200, ZJ[cJ++] = sJ >> 8, ZJ[cJ++] = 255 & sJ) : (ZJ[cJ++] = 201, ZJ[cJ++] = sJ >> 24, ZJ[cJ++] = sJ >> 16 & 255, ZJ[cJ++] = sJ >> 8 & 255, ZJ[cJ++] = 255 & sJ)
      }
      return ZJ[cJ++] = eJ, ZJ.set(JJ, cJ), cJ += sJ
    }

    function uZ(JJ, ZJ, cJ) {
      if (QZ.length > 0) {
        HZ.setUint32(QZ.position + JJ, zZ + cJ - QZ.position - JJ), QZ.stringsPosition = zZ - JJ;
        let eJ = QZ;
        QZ = null, ZJ(eJ[0]), ZJ(eJ[1])
      }
    }

    function OZ(JJ) {
      if (JJ.Class) {
        if (!JJ.pack && !JJ.write) throw new Error("Extension has no pack or write function");
        if (JJ.pack && !JJ.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        gZ.unshift(JJ.Class), tZ.unshift(JJ)
      }! function(JJ) {
        JJ.unpack ? qJ[JJ.type] = JJ.unpack : qJ[JJ.type] = JJ
      }(JJ)
    }

    function KZ(JJ, ZJ) {
      return JJ.isCompatible = JJ => {
        let cJ = !JJ || (ZJ.lastNamedStructuresLength || 0) === JJ.length;
        return cJ || ZJ._mergeStructures(JJ), cJ
      }, JJ
    }
    gZ = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, IJ], tZ = [{
      pack(JJ, ZJ, cJ) {
        let eJ = JJ.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === JJ.getMilliseconds()) && eJ >= 0 && eJ < 4294967296) {
          let {
            target: JJ,
            targetView: cJ,
            position: sJ
          } = ZJ(6);
          JJ[sJ++] = 214, JJ[sJ++] = 255, cJ.setUint32(sJ, eJ)
        } else if (eJ > 0 && eJ < 4294967296) {
          let {
            target: cJ,
            targetView: sJ,
            position: nJ
          } = ZJ(10);
          cJ[nJ++] = 215, cJ[nJ++] = 255, sJ.setUint32(nJ, 4e6 * JJ.getMilliseconds() + (eJ / 1e3 / 4294967296 | 0)), sJ.setUint32(nJ + 4, eJ)
        } else if (isNaN(eJ)) {
          if (this.onInvalidDate) return ZJ(0), cJ(this.onInvalidDate());
          let {
            target: JJ,
            targetView: eJ,
            position: sJ
          } = ZJ(3);
          JJ[sJ++] = 212, JJ[sJ++] = 255, JJ[sJ++] = 255
        } else {
          let {
            target: cJ,
            targetView: sJ,
            position: nJ
          } = ZJ(15);
          cJ[nJ++] = 199, cJ[nJ++] = 12, cJ[nJ++] = 255, sJ.setUint32(nJ, 1e6 * JJ.getMilliseconds()), sJ.setBigInt64(nJ + 4, BigInt(Math.floor(eJ)))
        }
      }
    }, {
      pack(JJ, ZJ, cJ) {
        if (this.setAsEmptyObject) return ZJ(0), cJ({});
        let eJ = Array.from(JJ),
          {
            target: sJ,
            position: nJ
          } = ZJ(this.moreTypes ? 3 : 0);
        this.moreTypes && (sJ[nJ++] = 212, sJ[nJ++] = 115, sJ[nJ++] = 0), cJ(eJ)
      }
    }, {
      pack(JJ, ZJ, cJ) {
        let {
          target: eJ,
          position: sJ
        } = ZJ(this.moreTypes ? 3 : 0);
        this.moreTypes && (eJ[sJ++] = 212, eJ[sJ++] = 101, eJ[sJ++] = 0), cJ([JJ.name, JJ.message, JJ.cause])
      }
    }, {
      pack(JJ, ZJ, cJ) {
        let {
          target: eJ,
          position: sJ
        } = ZJ(this.moreTypes ? 3 : 0);
        this.moreTypes && (eJ[sJ++] = 212, eJ[sJ++] = 120, eJ[sJ++] = 0), cJ([JJ.source, JJ.flags])
      }
    }, {
      pack(JJ, ZJ) {
        this.moreTypes ? dZ(JJ, 16, ZJ) : MZ(IZ ? Buffer.from(JJ) : new Uint8Array(JJ), ZJ)
      }
    }, {
      pack(JJ, ZJ) {
        let cJ = JJ.constructor;
        cJ !== LZ && this.moreTypes ? dZ(JJ, cZ.indexOf(cJ.name), ZJ) : MZ(JJ, ZJ)
      }
    }, {
      pack(JJ, ZJ) {
        let {
          target: cJ,
          position: eJ
        } = ZJ(1);
        cJ[eJ] = 193
      }
    }];
    let lZ = new kZ({
      useRecords: !1
    });
    const NZ = lZ.pack,
      yZ = lZ.pack,
      DZ = kZ,
      {
        NEVER: BZ,
        ALWAYS: rZ,
        DECIMAL_ROUND: mZ,
        DECIMAL_FIT: fZ
      } = RZ,
      XZ = 512,
      UZ = 1024,
      TZ = 2048;
    const oZ = function(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!JJ || "object" !== typeof JJ) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const cJ = new aJ(ZJ);
        let eJ;
        const sJ = JJ => {
          let ZJ;
          eJ && (JJ = Buffer.concat([eJ, JJ]), eJ = void 0);
          try {
            ZJ = cJ.unpackMultiple(JJ)
          } catch (sJ) {
            if (!sJ.incomplete) throw sJ;
            eJ = JJ.slice(sJ.lastPosition), ZJ = sJ.values
          }
          return ZJ
        };
        return "function" === typeof JJ[Symbol.iterator] ? function*() {
          for (const ZJ of JJ) yield* sJ(ZJ)
        }() : "function" === typeof JJ[Symbol.asyncIterator] ? async function*() {
          for await (const ZJ of JJ) yield* sJ(ZJ)
        }(): void 0
      },
      Jc = function(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (JJ && "object" === typeof JJ) {
          if ("function" === typeof JJ[Symbol.iterator]) return function*(JJ, ZJ) {
            const cJ = new kZ(ZJ);
            for (const eJ of JJ) yield cJ.pack(eJ)
          }(JJ, ZJ);
          if ("function" === typeof JJ.then || "function" === typeof JJ[Symbol.asyncIterator]) return async function*(JJ, ZJ) {
            const cJ = new kZ(ZJ);
            for await (const eJ of JJ) yield cJ.pack(eJ)
          }(JJ, ZJ);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      Zc = !1,
      cc = !0
  },
  10464: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      $changes: () => tJ,
      $childType: () => gJ,
      $decoder: () => iJ,
      $deleteByIndex: () => RJ,
      $encoder: () => FJ,
      $filter: () => hJ,
      $getByIndex: () => SJ,
      $numFields: () => HJ,
      $refId: () => PJ,
      $track: () => xJ,
      $values: () => wJ,
      ArraySchema: () => ce,
      Callbacks: () => es,
      ChangeTree: () => zc,
      CollectionSchema: () => ne,
      Decoder: () => me,
      Encoder: () => ye,
      FieldBuilder: () => xe,
      MapSchema: () => se,
      Metadata: () => mZ,
      OPERATION: () => sJ,
      Reflection: () => Te,
      ReflectionField: () => Xe,
      ReflectionType: () => Ue,
      Root: () => Qe,
      Schema: () => ve,
      SetSchema: () => We,
      StateCallbackStrategy: () => cs,
      StateView: () => Me,
      StreamSchema: () => Pe,
      TypeContext: () => KZ,
      createPool: () => ns,
      decode: () => jZ,
      decodeKeyValueOperation: () => Xc,
      decodeSchemaOperation: () => fc,
      defineCustomTypes: () => AZ,
      defineTypes: () => Ee,
      deprecated: () => Ae,
      dumpChanges: () => ae,
      encode: () => ZZ,
      encodeArray: () => uc,
      encodeIndexedEntry: () => Mc,
      encodeKeyValueOperation: () => Yc,
      encodeMapEntry: () => dc,
      encodeSchemaOperation: () => kc,
      kC: () => te,
      fullStateOnly: () => je,
      getDecoderStateCallbacks: () => oe,
      getEncodeDescriptor: () => Jc,
      getRawChangesCallback: () => Zs,
      isBuilder: () => Fe,
      patchOnly: () => qe,
      registerType: () => LZ,
      schema: () => He,
      t: () => Re,
      type: () => Ie,
      unreliable: () => pe,
      view: () => ge
    });
    const eJ = 255;
    var sJ;

    function nJ(JJ) {
      Object.defineProperty(JJ, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(JJ) {
      JJ[JJ.ADD = 128] = "ADD", JJ[JJ.REPLACE = 0] = "REPLACE", JJ[JJ.DELETE = 64] = "DELETE", JJ[JJ.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", JJ[JJ.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", JJ[JJ.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", JJ[JJ.CLEAR = 10] = "CLEAR", JJ[JJ.REVERSE = 15] = "REVERSE", JJ[JJ.MOVE = 32] = "MOVE", JJ[JJ.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", JJ[JJ.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(sJ || (sJ = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const WJ = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const JJ = "colyseus.symbolRegistry",
        ZJ = WJ[JJ] || (WJ[JJ] = Object.create(null));
      Symbol.for = function(JJ) {
        return ZJ[JJ] || (ZJ[JJ] = Symbol(JJ))
      }, Symbol.keyFor = function(JJ) {
        for (const cJ in ZJ)
          if (ZJ[cJ] === JJ) return cJ
      }
    }
    const PJ = Symbol.for("$refId"),
      xJ = "~track",
      FJ = "~encoder",
      iJ = "~decoder",
      hJ = "~filter",
      SJ = "~getByIndex",
      RJ = "~deleteByIndex",
      CJ = "~resyncPrune",
      tJ = Symbol.for("$changes"),
      gJ = Symbol.for("$childType"),
      pJ = Symbol.for("$proxyTarget"),
      qJ = "~onEncodeEnd",
      jJ = "~reset",
      IJ = "~onDecodeEnd",
      wJ = Symbol.for("$values"),
      LJ = "~builder",
      AJ = "~descriptors",
      bJ = "~__encodeDescriptor",
      EJ = "~encoders",
      HJ = "~__numFields",
      aJ = "~__refTypeFieldIndexes",
      vJ = "~__viewFieldIndexes",
      zJ = "$__fieldIndexesByViewTag",
      QJ = "~__unreliableFieldIndexes",
      VJ = "~__patchOnlyFieldIndexes",
      GJ = "~__fullSyncSkipIndexes",
      kJ = "~__fullStateOnlyFieldIndexes",
      dJ = "~__streamFieldIndexes",
      MJ = "~__streamPriorities";
    let YJ;
    try {
      YJ = new TextEncoder
    } catch (Ws) {}
    const uJ = new ArrayBuffer(8),
      OJ = new Int32Array(uJ),
      KJ = new Float32Array(uJ),
      lJ = new Float64Array(uJ),
      NJ = new BigInt64Array(uJ),
      yJ = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(JJ, ZJ) {
        for (var cJ = 0, eJ = 0, sJ = 0, nJ = JJ.length; sJ < nJ; sJ++)(cJ = JJ.charCodeAt(sJ)) < 128 ? eJ += 1 : cJ < 2048 ? eJ += 2 : cJ < 55296 || cJ >= 57344 ? eJ += 3 : (sJ++, eJ += 4);
        return eJ
      };

    function DJ(JJ, ZJ, cJ) {
      for (var eJ = 0, sJ = 0, nJ = ZJ.length; sJ < nJ; sJ++)(eJ = ZJ.charCodeAt(sJ)) < 128 ? JJ[cJ.offset++] = eJ : eJ < 2048 ? (JJ[cJ.offset] = 192 | eJ >> 6, JJ[cJ.offset + 1] = 128 | 63 & eJ, cJ.offset += 2) : eJ < 55296 || eJ >= 57344 ? (JJ[cJ.offset] = 224 | eJ >> 12, JJ[cJ.offset + 1] = 128 | eJ >> 6 & 63, JJ[cJ.offset + 2] = 128 | 63 & eJ, cJ.offset += 3) : (sJ++, eJ = 65536 + ((1023 & eJ) << 10 | 1023 & ZJ.charCodeAt(sJ)), JJ[cJ.offset] = 240 | eJ >> 18, JJ[cJ.offset + 1] = 128 | eJ >> 12 & 63, JJ[cJ.offset + 2] = 128 | eJ >> 6 & 63, JJ[cJ.offset + 3] = 128 | 63 & eJ, cJ.offset += 4)
    }

    function BJ(JJ, ZJ, cJ) {
      JJ[cJ.offset++] = 255 & ZJ
    }

    function rJ(JJ, ZJ, cJ) {
      JJ[cJ.offset++] = 255 & ZJ, JJ[cJ.offset++] = ZJ >> 8 & 255
    }

    function mJ(JJ, ZJ, cJ) {
      JJ[cJ.offset++] = 255 & ZJ, JJ[cJ.offset++] = ZJ >> 8 & 255
    }

    function fJ(JJ, ZJ, cJ) {
      JJ[cJ.offset++] = 255 & ZJ, JJ[cJ.offset++] = ZJ >> 8 & 255, JJ[cJ.offset++] = ZJ >> 16 & 255, JJ[cJ.offset++] = ZJ >> 24 & 255
    }

    function XJ(JJ, ZJ, cJ) {
      const eJ = ZJ >> 24,
        sJ = ZJ >> 16,
        nJ = ZJ >> 8,
        WJ = ZJ;
      JJ[cJ.offset++] = 255 & WJ, JJ[cJ.offset++] = 255 & nJ, JJ[cJ.offset++] = 255 & sJ, JJ[cJ.offset++] = 255 & eJ
    }

    function UJ(JJ, ZJ, cJ) {
      const eJ = Math.floor(ZJ / Math.pow(2, 32));
      XJ(JJ, ZJ >>> 0, cJ), XJ(JJ, eJ, cJ)
    }

    function TJ(JJ, ZJ, cJ) {
      const eJ = ZJ / Math.pow(2, 32) | 0;
      XJ(JJ, ZJ >>> 0, cJ), XJ(JJ, eJ, cJ)
    }

    function oJ(JJ, ZJ, cJ) {
      KJ[0] = ZJ, fJ(JJ, OJ[0], cJ)
    }

    function JZ(JJ, ZJ, cJ) {
      lJ[0] = ZJ, fJ(JJ, OJ[0], cJ), fJ(JJ, OJ[1], cJ)
    }
    const ZZ = {
        int8: BJ,
        uint8: function(JJ, ZJ, cJ) {
          JJ[cJ.offset++] = 255 & ZJ
        },
        int16: rJ,
        uint16: mJ,
        int32: fJ,
        uint32: XJ,
        int64: UJ,
        uint64: TJ,
        bigint64: function(JJ, ZJ, cJ) {
          NJ[0] = BigInt.asIntN(64, ZJ), fJ(JJ, OJ[0], cJ), fJ(JJ, OJ[1], cJ)
        },
        biguint64: function(JJ, ZJ, cJ) {
          NJ[0] = BigInt.asIntN(64, ZJ), fJ(JJ, OJ[0], cJ), fJ(JJ, OJ[1], cJ)
        },
        float32: oJ,
        float64: JZ,
        boolean: function(JJ, ZJ, cJ) {
          JJ[cJ.offset++] = ZJ ? 1 : 0
        },
        string: function(JJ, ZJ, cJ) {
          ZJ || (ZJ = "");
          let eJ = yJ(ZJ, "utf8"),
            sJ = 0;
          if (eJ < 32) JJ[cJ.offset++] = 160 | eJ, sJ = 1;
          else if (eJ < 256) JJ[cJ.offset++] = 217, JJ[cJ.offset++] = eJ, sJ = 2;
          else if (eJ < 65536) JJ[cJ.offset++] = 218, mJ(JJ, eJ, cJ), sJ = 3;
          else {
            if (!(eJ < 4294967296)) throw new Error("String too long");
            JJ[cJ.offset++] = 219, XJ(JJ, eJ, cJ), sJ = 5
          }
          return DJ(JJ, ZJ, cJ), sJ + eJ
        },
        number: function JJ(ZJ, cJ, eJ) {
          return isNaN(cJ) ? JJ(ZJ, 0, eJ) : isFinite(cJ) ? cJ !== (0 | cJ) ? Math.abs(cJ) <= 34028235e31 && (KJ[0] = cJ, Math.abs(Math.abs(KJ[0]) - Math.abs(cJ)) < 1e-4) ? (ZJ[eJ.offset++] = 202, oJ(ZJ, cJ, eJ), 5) : (ZJ[eJ.offset++] = 203, JZ(ZJ, cJ, eJ), 9) : cJ >= 0 ? cJ < 128 ? (ZJ[eJ.offset++] = 255 & cJ, 1) : cJ < 256 ? (ZJ[eJ.offset++] = 204, ZJ[eJ.offset++] = 255 & cJ, 2) : cJ < 65536 ? (ZJ[eJ.offset++] = 205, mJ(ZJ, cJ, eJ), 3) : cJ < 4294967296 ? (ZJ[eJ.offset++] = 206, XJ(ZJ, cJ, eJ), 5) : (ZJ[eJ.offset++] = 207, TJ(ZJ, cJ, eJ), 9) : cJ >= -32 ? (ZJ[eJ.offset++] = 224 | cJ + 32, 1) : cJ >= -128 ? (ZJ[eJ.offset++] = 208, BJ(ZJ, cJ, eJ), 2) : cJ >= -32768 ? (ZJ[eJ.offset++] = 209, rJ(ZJ, cJ, eJ), 3) : cJ >= -2147483648 ? (ZJ[eJ.offset++] = 210, fJ(ZJ, cJ, eJ), 5) : (ZJ[eJ.offset++] = 211, UJ(ZJ, cJ, eJ), 9) : JJ(ZJ, cJ > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, eJ)
        },
        utf8Write: DJ,
        utf8Length: yJ
      },
      cZ = new ArrayBuffer(8),
      eZ = new Int32Array(cZ),
      sZ = new Float32Array(cZ),
      nZ = new Float64Array(cZ),
      WZ = new BigUint64Array(cZ),
      PZ = new BigInt64Array(cZ);

    function xZ(JJ, ZJ, cJ) {
      cJ > JJ.length - ZJ.offset && (cJ = JJ.length - ZJ.offset);
      for (var eJ = "", sJ = 0, nJ = ZJ.offset, WJ = ZJ.offset + cJ; nJ < WJ; nJ++) {
        var PJ = JJ[nJ];
        if (0 !== (128 & PJ))
          if (192 !== (224 & PJ))
            if (224 !== (240 & PJ)) {
              if (240 !== (248 & PJ)) {
                console.error("decode.utf8Read(): Invalid byte " + PJ + " at offset " + nJ + ". Skip to end of string: " + (ZJ.offset + cJ));
                break
              }(sJ = (7 & PJ) << 18 | (63 & JJ[++nJ]) << 12 | (63 & JJ[++nJ]) << 6 | 63 & JJ[++nJ]) >= 65536 ? (sJ -= 65536, eJ += String.fromCharCode(55296 + (sJ >>> 10), 56320 + (1023 & sJ))) : eJ += String.fromCharCode(sJ)
            } else eJ += String.fromCharCode((15 & PJ) << 12 | (63 & JJ[++nJ]) << 6 | 63 & JJ[++nJ]);
        else eJ += String.fromCharCode((31 & PJ) << 6 | 63 & JJ[++nJ]);
        else eJ += String.fromCharCode(PJ)
      }
      return ZJ.offset += cJ, eJ
    }

    function FZ(JJ, ZJ) {
      return iZ(JJ, ZJ) << 24 >> 24
    }

    function iZ(JJ, ZJ) {
      return JJ[ZJ.offset++]
    }

    function hZ(JJ, ZJ) {
      return SZ(JJ, ZJ) << 16 >> 16
    }

    function SZ(JJ, ZJ) {
      return JJ[ZJ.offset++] | JJ[ZJ.offset++] << 8
    }

    function RZ(JJ, ZJ) {
      return JJ[ZJ.offset++] | JJ[ZJ.offset++] << 8 | JJ[ZJ.offset++] << 16 | JJ[ZJ.offset++] << 24
    }

    function CZ(JJ, ZJ) {
      return RZ(JJ, ZJ) >>> 0
    }

    function tZ(JJ, ZJ) {
      return eZ[0] = RZ(JJ, ZJ), sZ[0]
    }

    function gZ(JJ, ZJ) {
      return eZ[0] = RZ(JJ, ZJ), eZ[1] = RZ(JJ, ZJ), nZ[0]
    }

    function pZ(JJ, ZJ) {
      const cJ = CZ(JJ, ZJ);
      return RZ(JJ, ZJ) * Math.pow(2, 32) + cJ
    }

    function qZ(JJ, ZJ) {
      const cJ = CZ(JJ, ZJ);
      return CZ(JJ, ZJ) * Math.pow(2, 32) + cJ
    }
    const jZ = {
        utf8Read: xZ,
        int8: FZ,
        uint8: iZ,
        int16: hZ,
        uint16: SZ,
        int32: RZ,
        uint32: CZ,
        float32: tZ,
        float64: gZ,
        int64: pZ,
        uint64: qZ,
        bigint64: function(JJ, ZJ) {
          return eZ[0] = RZ(JJ, ZJ), eZ[1] = RZ(JJ, ZJ), PZ[0]
        },
        biguint64: function(JJ, ZJ) {
          return eZ[0] = RZ(JJ, ZJ), eZ[1] = RZ(JJ, ZJ), WZ[0]
        },
        boolean: function(JJ, ZJ) {
          return iZ(JJ, ZJ) > 0
        },
        string: function(JJ, ZJ) {
          const cJ = JJ[ZJ.offset++];
          let eJ;
          return cJ < 192 ? eJ = 31 & cJ : 217 === cJ ? eJ = iZ(JJ, ZJ) : 218 === cJ ? eJ = SZ(JJ, ZJ) : 219 === cJ && (eJ = CZ(JJ, ZJ)), xZ(JJ, ZJ, eJ)
        },
        number: function(JJ, ZJ) {
          const cJ = JJ[ZJ.offset++];
          return cJ < 128 ? cJ : 202 === cJ ? tZ(JJ, ZJ) : 203 === cJ ? gZ(JJ, ZJ) : 204 === cJ ? iZ(JJ, ZJ) : 205 === cJ ? SZ(JJ, ZJ) : 206 === cJ ? CZ(JJ, ZJ) : 207 === cJ ? qZ(JJ, ZJ) : 208 === cJ ? FZ(JJ, ZJ) : 209 === cJ ? hZ(JJ, ZJ) : 210 === cJ ? RZ(JJ, ZJ) : 211 === cJ ? pZ(JJ, ZJ) : cJ > 223 ? -1 * (255 - cJ + 1) : void 0
        },
        stringCheck: function(JJ, ZJ) {
          const cJ = JJ[ZJ.offset];
          return cJ < 192 && cJ > 160 || 217 === cJ || 218 === cJ || 219 === cJ
        }
      },
      IZ = {},
      wZ = new Map;

    function LZ(JJ, ZJ) {
      ZJ.constructor && (Object.prototype.hasOwnProperty.call(ZJ, "constructor") && null == ZJ.constructor[Symbol.metadata] && nJ(ZJ.constructor), wZ.set(ZJ.constructor, JJ), IZ[JJ] = ZJ), ZJ.encode && (ZZ[JJ] = ZJ.encode), ZJ.decode && (jZ[JJ] = ZJ.decode)
    }

    function AZ(JJ) {
      for (const ZJ in JJ) LZ(ZJ, JJ[ZJ]);
      return JJ => Ie(JJ)
    }
    const bZ = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function EZ() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function HZ(JJ) {
      return JJ._stream ??= EZ()
    }

    function aZ(JJ, ZJ, cJ) {
      0 === ZJ.activeViews.size && HZ(JJ).broadcastPending.add(cJ)
    }

    function vZ(JJ, ZJ, cJ, eJ) {
      const nJ = JJ._stream;
      if (void 0 === nJ) return !0;
      let WJ = !1;
      return nJ.broadcastPending.delete(eJ) ? WJ = !0 : nJ.sentBroadcast.delete(eJ) && nJ.broadcastDeletes.add(eJ), ZJ.forEachActiveView((JJ => {
        const ZJ = nJ.pendingByView.get(JJ.id);
        if (ZJ?.has(eJ)) return ZJ.delete(eJ), void(WJ = !0);
        const PJ = nJ.sentByView.get(JJ.id);
        if (PJ?.has(eJ)) {
          PJ.delete(eJ);
          let ZJ = JJ.changes.get(cJ);
          void 0 === ZJ && (ZJ = new Map, JJ.changes.set(cJ, ZJ)), ZJ.set(eJ, sJ.DELETE)
        }
      })), WJ
    }

    function zZ(JJ, ZJ) {
      const cJ = JJ._stream?.pendingByView;
      if (void 0 === cJ) return !1;
      for (const [eJ, sJ] of cJ)
        if (sJ.size > 0 && void 0 !== ZJ.activeViews.get(eJ)?.deref()) return !0;
      return !1
    }

    function QZ(JJ) {
      const ZJ = JJ._stream;
      return void 0 !== ZJ && (ZJ.broadcastPending.size > 0 || ZJ.broadcastDeletes.size > 0)
    }

    function VZ(JJ, ZJ, cJ) {
      const eJ = HZ(JJ);
      let sJ = eJ.pendingByView.get(ZJ);
      void 0 === sJ && (sJ = new Set, eJ.pendingByView.set(ZJ, sJ)), sJ.add(cJ)
    }

    function GZ(JJ, ZJ) {
      const cJ = JJ._stream;
      void 0 !== cJ && (cJ.pendingByView.delete(ZJ), cJ.sentByView.delete(ZJ), cJ.priorityByView?.delete(ZJ))
    }
    const kZ = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function dZ(JJ) {
      if (null == JJ || "object" !== typeof JJ) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: ZJ,
        max: cJ
      } = JJ;
      if ("number" !== typeof ZJ || "number" !== typeof cJ || !(cJ > ZJ) || !Number.isFinite(ZJ) || !Number.isFinite(cJ)) throw new Error(`t.quantized(): require finite min < max (got min=${ZJ}, max=${cJ}).`);
      const eJ = JJ.bits ?? 16;
      if (8 !== eJ && 16 !== eJ && 32 !== eJ) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${eJ}).`);
      const sJ = JJ.mode ?? "clamp";
      if ("clamp" !== sJ && "wrap" !== sJ) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(sJ)}).`);
      const nJ = "wrap" === sJ,
        WJ = Math.pow(2, eJ);
      return {
        min: ZJ,
        max: cJ,
        bits: eJ,
        wrap: nJ,
        wire: kZ[eJ],
        range: cJ - ZJ,
        span: nJ ? WJ : ZJ === -cJ ? WJ - 2 : WJ - 1
      }
    }

    function MZ(JJ) {
      return null !== JJ && "object" === typeof JJ && void 0 !== JJ.quantized
    }

    function YZ(JJ, ZJ) {
      if (JJ.wrap) {
        if (!Number.isFinite(ZJ)) return 0;
        const cJ = JJ.range;
        let eJ = (ZJ - JJ.min) % cJ;
        eJ < 0 && (eJ += cJ);
        const sJ = JJ.span;
        return Math.floor(eJ / cJ * sJ + .5) % sJ
      }
      if (ZJ !== ZJ) return 0;
      const cJ = ZJ < JJ.min ? JJ.min : ZJ > JJ.max ? JJ.max : ZJ;
      return Math.floor((cJ - JJ.min) / JJ.range * JJ.span + .5)
    }

    function uZ(JJ, ZJ) {
      return JJ.min + ZJ / JJ.span * JJ.range
    }

    function OZ(JJ) {
      const ZJ = ZZ[JJ.wire];
      return (cJ, eJ, sJ) => ZJ(cJ, YZ(JJ, eJ), sJ)
    }
    class KZ {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(JJ) {
        const ZJ = Object.getPrototypeOf(JJ);
        if (ZJ !== ve) {
          let cJ = KZ.inheritedTypes.get(ZJ);
          cJ || (cJ = new Set, KZ.inheritedTypes.set(ZJ, cJ)), cJ.add(JJ)
        }
      }
      static cache(JJ) {
        let ZJ = KZ.cachedContexts.get(JJ);
        return ZJ || (ZJ = new KZ(JJ), KZ.cachedContexts.set(JJ, ZJ)), ZJ
      }
      constructor(JJ) {
        JJ && this.discoverTypes(JJ)
      }
      has(JJ) {
        return this.schemas.has(JJ)
      }
      get(JJ) {
        return this.types[JJ]
      }
      add(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(JJ) && (this.types[ZJ] = JJ, null == JJ[Symbol.metadata] && mZ.initialize(JJ), this.schemas.set(JJ, ZJ), !0)
      }
      getTypeId(JJ) {
        return this.schemas.get(JJ)
      }
      discoverTypes(JJ) {
        if (!this.add(JJ)) return;
        KZ.inheritedTypes.get(JJ)?.forEach((JJ => {
          this.discoverTypes(JJ)
        }));
        let ZJ = JJ;
        for (;
          (ZJ = Object.getPrototypeOf(ZJ)) && ZJ !== ve && ZJ !== Function.prototype;) this.discoverTypes(ZJ);
        const cJ = JJ[Symbol.metadata];
        (cJ[vJ] || cJ[dJ]) && (this.hasFilters = !0);
        for (const eJ in cJ) {
          const JJ = cJ[eJ].type;
          if ("string" !== typeof JJ && !MZ(JJ))
            if ("function" === typeof JJ) this.discoverTypes(JJ);
            else {
              const ZJ = Object.values(JJ)[0];
              if ("string" === typeof ZJ) continue;
              this.discoverTypes(ZJ)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function lZ(JJ) {
      const ZJ = yZ(JJ);
      return ZJ ? {
        complexTypeKlass: IZ[ZJ],
        childType: JJ[ZJ]
      } : {
        complexTypeKlass: !1,
        childType: JJ
      }
    }

    function NZ(JJ, ZJ) {
      const cJ = DZ(JJ),
        eJ = yZ(cJ),
        sJ = eJ && yZ(cJ[eJ]);
      if (sJ) throw new Error(`${ZJ?`${ZJ}: `:""}@colyseus/schema: nested collections are not supported ("${eJ}" of "${sJ}"). Collections can only hold primitive types or Schema classes, wrap the inner ${sJ} in a Schema class.`);
      return cJ
    }

    function yZ(JJ) {
      return "object" === typeof JJ && null !== JJ ? Object.keys(JJ).find((JJ => void 0 !== IZ[JJ])) : void 0
    }

    function DZ(JJ) {
      if ("object" !== typeof JJ || null === JJ) return JJ;
      if (Array.isArray(JJ)) return {
        array: DZ(JJ[0])
      };
      const ZJ = function(JJ) {
        const ZJ = Object.keys(JJ),
          cJ = ZJ.filter((JJ => /\d+/.test(JJ)));
        if (cJ.length > 0 && cJ.length === ZJ.length / 2 && JJ[JJ[cJ[0]]] == cJ[0]) return "number";
        if (ZJ.length > 0 && ZJ.every((ZJ => JJ[ZJ] === ZJ))) return "string"
      }(JJ);
      if (ZJ) return ZJ;
      if (MZ(JJ)) return "string" === typeof JJ.quantized.wire ? JJ : {
        quantized: dZ(JJ.quantized)
      };
      if (void 0 !== JJ.type) return DZ(JJ.type);
      const cJ = yZ(JJ);
      return cJ && (JJ[cJ] = DZ(JJ[cJ])), JJ
    }
    const BZ = [aJ, QJ, VJ, GJ, kJ, dJ, EJ];

    function rZ(JJ, ZJ, cJ) {
      JJ[ZJ] || Object.defineProperty(JJ, ZJ, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), JJ[ZJ].push(cJ)
    }
    const mZ = {
        addField(JJ, ZJ, cJ, eJ, sJ) {
          if (ZJ >= 63) throw new Error(`Can't define field '${cJ}'.\nSchema instances may only have up to 63 fields.`);
          JJ[ZJ] = Object.assign(JJ[ZJ] || {}, {
            type: eJ,
            index: ZJ,
            name: cJ
          }), Object.defineProperty(JJ, AJ, {
            value: JJ[AJ] || {},
            enumerable: !1,
            configurable: !0
          }), JJ[AJ][cJ] = sJ || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(JJ, HJ, {
            value: ZJ,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(JJ, cJ, {
            value: ZJ,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof JJ[ZJ].type || MZ(JJ[ZJ].type) || (void 0 === JJ[aJ] && Object.defineProperty(JJ, aJ, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), JJ[aJ].push(ZJ));
          const nJ = JJ[ZJ].type;
          if (nJ && "object" === typeof nJ && void 0 !== nJ.stream) {
            if (void 0 !== nJ.array) throw new Error(bZ);
            JJ[ZJ].stream = !0, JJ[dJ] || Object.defineProperty(JJ, dJ, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), JJ[dJ].includes(ZJ) || JJ[dJ].push(ZJ);
            const sJ = eJ?.priority;
            "function" === typeof sJ && mZ.setStreamPriority(JJ, cJ, sJ)
          }
        },
        setTag(JJ, ZJ, cJ) {
          const eJ = JJ[ZJ];
          if (JJ[eJ].tag = cJ, JJ[vJ] || (Object.defineProperty(JJ, vJ, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(JJ, zJ, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), JJ[vJ].push(eJ), cJ < 0) JJ[zJ][cJ] || (JJ[zJ][cJ] = []), JJ[zJ][cJ].push(eJ);
          else
            for (let sJ = cJ; sJ > 0; sJ &= sJ - 1) {
              const ZJ = sJ & -sJ;
              JJ[zJ][ZJ] || (JJ[zJ][ZJ] = []), JJ[zJ][ZJ].push(eJ)
            }
        },
        setUnreliable(JJ, ZJ) {
          const cJ = JJ[ZJ];
          if ("string" !== typeof JJ[cJ].type) throw new Error(`@unreliable cannot be applied to ref-type field "${ZJ}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          JJ[cJ].unreliable = !0, JJ[QJ] || Object.defineProperty(JJ, QJ, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), JJ[QJ].push(cJ)
        },
        setPatchOnly(JJ, ZJ) {
          const cJ = JJ[ZJ];
          if (JJ[cJ].fullStateOnly) throw new Error(`field "${ZJ}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          JJ[cJ].patchOnly = !0, rZ(JJ, VJ, cJ), rZ(JJ, GJ, cJ)
        },
        setDeprecated(JJ, ZJ) {
          const cJ = JJ[ZJ];
          JJ[cJ].deprecated = !0, rZ(JJ, GJ, cJ), Object.defineProperty(JJ, cJ, {
            value: JJ[cJ],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(JJ, ZJ) {
          const cJ = JJ[ZJ];
          if (JJ[cJ].patchOnly) throw new Error(`field "${ZJ}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          JJ[cJ].fullStateOnly = !0, rZ(JJ, kJ, cJ)
        },
        setStream(JJ, ZJ) {
          const cJ = JJ[ZJ];
          JJ[cJ].stream = !0, JJ[dJ] || Object.defineProperty(JJ, dJ, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), JJ[dJ].push(cJ)
        },
        setStreamPriority(JJ, ZJ, cJ) {
          const eJ = JJ[ZJ];
          JJ[MJ] || Object.defineProperty(JJ, MJ, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), JJ[MJ][eJ] = cJ
        },
        getStreamPriority: (JJ, ZJ) => JJ?.[MJ]?.[ZJ],
        defineField(JJ, ZJ, cJ, eJ, sJ) {
          const nJ = NZ(sJ, `${JJ.name}.${eJ}`),
            {
              complexTypeKlass: WJ,
              childType: PJ
            } = lZ(nJ);
          mZ.addField(ZJ, cJ, eJ, nJ, Le(eJ, cJ, PJ, WJ)), ZJ[AJ][eJ] && Object.defineProperty(JJ.prototype, eJ, ZJ[AJ][eJ]), ("string" === typeof nJ || MZ(nJ)) && (ZJ[EJ] || Object.defineProperty(ZJ, EJ, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ZJ[EJ][cJ] = "string" === typeof nJ ? ZZ[nJ] : OZ(nJ.quantized))
        },
        setFields(JJ, ZJ) {
          const cJ = JJ.prototype.constructor;
          KZ.register(cJ);
          const eJ = Object.getPrototypeOf(cJ),
            sJ = eJ && eJ[Symbol.metadata],
            nJ = mZ.initialize(cJ);
          cJ[xJ] || (cJ[xJ] = ve[xJ]), cJ[FJ] || (cJ[FJ] = ve[FJ]), cJ[iJ] || (cJ[iJ] = ve[iJ]), cJ.prototype.toJSON || (cJ.prototype.toJSON = ve.prototype.toJSON);
          let WJ = nJ[HJ] ?? (sJ && sJ[HJ]) ?? -1;
          WJ++, nJ[EJ] || Object.defineProperty(nJ, EJ, {
            value: sJ?.[EJ] ? [...sJ[EJ]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const PJ in ZJ) {
            if (void 0 !== nJ[PJ]) throw new Error(`@colyseus/schema: Duplicate '${PJ}' definition on '${cJ.name||"(anonymous)"}'.`);
            mZ.defineField(cJ, nJ, WJ, PJ, ZJ[PJ]), WJ++
          }
          return JJ
        },
        isDeprecated: (JJ, ZJ) => !0 === JJ[ZJ].deprecated,
        initialize(JJ) {
          const ZJ = Object.getPrototypeOf(JJ),
            cJ = ZJ[Symbol.metadata];
          let eJ = JJ[Symbol.metadata] ?? Object.create(null);
          if (ZJ !== ve && eJ === cJ && (eJ = Object.create(null), cJ)) {
            Object.setPrototypeOf(eJ, cJ), Object.defineProperty(eJ, HJ, {
              value: cJ[HJ],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== cJ[vJ] && (Object.defineProperty(eJ, vJ, {
              value: [...cJ[vJ]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(eJ, zJ, {
              value: {
                ...cJ[zJ]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const JJ of BZ) {
              const ZJ = cJ[JJ];
              void 0 !== ZJ && Object.defineProperty(eJ, JJ, {
                value: [...ZJ],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(eJ, AJ, {
              value: {
                ...cJ[AJ]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(JJ, Symbol.metadata, {
            value: eJ,
            writable: !1,
            configurable: !0
          }), eJ
        },
        isValidInstance: JJ => JJ.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(JJ.constructor[Symbol.metadata], HJ),
        getFields(JJ) {
          const ZJ = JJ[Symbol.metadata],
            cJ = {};
          for (let eJ = 0; eJ <= ZJ[HJ]; eJ++) cJ[ZJ[eJ].name] = ZJ[eJ].type;
          return cJ
        },
        hasViewTagAtIndex: (JJ, ZJ) => JJ?.[vJ]?.includes(ZJ),
        hasUnreliableAtIndex: (JJ, ZJ) => JJ?.[QJ]?.includes(ZJ),
        hasPatchOnlyAtIndex: (JJ, ZJ) => JJ?.[VJ]?.includes(ZJ),
        hasFullStateOnlyAtIndex: (JJ, ZJ) => JJ?.[kJ]?.includes(ZJ),
        hasStreamAtIndex: (JJ, ZJ) => JJ?.[dJ]?.includes(ZJ)
      },
      fZ = (JJ, ZJ, cJ) => JJ(ZJ, cJ);
    class XZ {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(JJ) {
        this.ops = new Uint8Array(Math.max(JJ + 1, 1))
      }
      record(JJ, ZJ) {
        const cJ = this.ops[JJ];
        0 === cJ ? this.ops[JJ] = ZJ : (cJ === sJ.DELETE || cJ === sJ.ADD && ZJ === sJ.DELETE_AND_ADD) && (this.ops[JJ] = sJ.DELETE_AND_ADD), JJ < 32 ? this.dirtyLow |= 1 << JJ : this.dirtyHigh |= 1 << JJ - 32
      }
      recordDelete(JJ, ZJ) {
        this.ops[JJ] = ZJ, JJ < 32 ? this.dirtyLow |= 1 << JJ : this.dirtyHigh |= 1 << JJ - 32
      }
      recordRaw(JJ, ZJ) {
        this.record(JJ, ZJ)
      }
      operationAt(JJ) {
        const ZJ = this.ops[JJ];
        return 0 === ZJ ? void 0 : ZJ
      }
      setOperationAt(JJ, ZJ) {
        this.ops[JJ] = ZJ
      }
      forEach(JJ) {
        this.forEachWithCtx(JJ, fZ)
      }
      forEachWithCtx(JJ, ZJ) {
        let cJ = this.dirtyLow,
          eJ = this.dirtyHigh;
        const sJ = this.ops;
        for (; 0 !== cJ;) {
          const eJ = cJ & -cJ,
            nJ = 31 - Math.clz32(eJ);
          cJ ^= eJ, ZJ(JJ, nJ, sJ[nJ])
        }
        for (; 0 !== eJ;) {
          const cJ = eJ & -eJ,
            nJ = 31 - Math.clz32(cJ) + 32;
          eJ ^= cJ, ZJ(JJ, nJ, sJ[nJ])
        }
      }
      size() {
        return TZ(this.dirtyLow) + TZ(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class UZ {
      Wt = new Map;
      pureOps = [];
      record(JJ, ZJ) {
        const cJ = this.Wt.get(JJ);
        void 0 === cJ ? this.Wt.set(JJ, ZJ) : (cJ === sJ.DELETE || cJ === sJ.ADD && ZJ === sJ.DELETE_AND_ADD) && this.Wt.set(JJ, sJ.DELETE_AND_ADD)
      }
      recordDelete(JJ, ZJ) {
        this.Wt.set(JJ, ZJ)
      }
      recordRaw(JJ, ZJ) {
        this.Wt.set(JJ, ZJ)
      }
      recordPure(JJ) {
        this.pureOps.push([this.Wt.size, JJ])
      }
      operationAt(JJ) {
        return this.Wt.get(JJ)
      }
      setOperationAt(JJ, ZJ) {
        this.Wt.has(JJ) && this.Wt.set(JJ, ZJ)
      }
      forEach(JJ) {
        this.forEachWithCtx(JJ, fZ)
      }
      forEachWithCtx(JJ, ZJ) {
        const cJ = this.pureOps;
        if (cJ.length > 0) {
          let eJ = 0,
            sJ = 0;
          for (const [nJ, WJ] of this.Wt) {
            for (; eJ < cJ.length && cJ[eJ][0] <= sJ;) {
              const sJ = cJ[eJ++][1];
              ZJ(JJ, -sJ, sJ)
            }
            ZJ(JJ, nJ, WJ), sJ++
          }
          for (; eJ < cJ.length;) {
            const sJ = cJ[eJ++][1];
            ZJ(JJ, -sJ, sJ)
          }
        } else
          for (const [eJ, sJ] of this.Wt) ZJ(JJ, eJ, sJ)
      }
      size() {
        return this.Wt.size + this.pureOps.length
      }
      has() {
        return this.Wt.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.Wt.clear(), this.pureOps.length = 0
      }
      shift(JJ) {
        const ZJ = new Map;
        for (const [cJ, eJ] of this.Wt) ZJ.set(cJ + JJ, eJ);
        this.Wt = ZJ
      }
    }

    function TZ(JJ) {
      return 16843009 * ((JJ = (858993459 & (JJ -= JJ >>> 1 & 1431655765)) + (JJ >>> 2 & 858993459)) + (JJ >>> 4) & 252645135) >>> 24
    }

    function oZ(JJ) {
      if (void 0 === JJ) return 0;
      let ZJ = 0;
      for (let cJ = 0, eJ = JJ.length; cJ < eJ; cJ++) {
        const eJ = JJ[cJ];
        eJ < 32 && (ZJ |= 1 << eJ)
      }
      return ZJ
    }

    function Jc(JJ) {
      const ZJ = JJ.constructor;
      if (Object.prototype.hasOwnProperty.call(ZJ, bJ)) return ZJ[bJ];
      const cJ = ZJ[Symbol.metadata],
        eJ = mZ.isValidInstance(JJ),
        sJ = (cJ?.[vJ]?.length ?? 0) > 0,
        nJ = function(JJ) {
          const ZJ = [],
            cJ = [],
            eJ = [],
            sJ = [],
            nJ = JJ?.[HJ];
          if (void 0 === nJ) return {
            names: ZJ,
            types: cJ,
            tags: eJ,
            encoders: sJ
          };
          const WJ = JJ[EJ];
          for (let PJ = 0; PJ <= nJ; PJ++) {
            const nJ = JJ[PJ];
            void 0 !== nJ ? (ZJ[PJ] = nJ.name, cJ[PJ] = nJ.type, eJ[PJ] = nJ.tag, sJ[PJ] = WJ?.[PJ]) : (ZJ[PJ] = void 0, cJ[PJ] = void 0, eJ[PJ] = void 0, sJ[PJ] = void 0)
          }
          return {
            names: ZJ,
            types: cJ,
            tags: eJ,
            encoders: sJ
          }
        }(cJ),
        WJ = eJ && !sJ ? void 0 : ZJ[hJ],
        PJ = {
          encoder: ZJ[FJ],
          filter: WJ,
          metadata: cJ,
          isSchema: eJ,
          filterBitmask: eJ ? oZ(cJ?.[vJ]) : 0,
          hasAnyFullStateOnly: (cJ?.[kJ]?.length ?? 0) > 0,
          hasAnyUnreliable: (cJ?.[QJ]?.length ?? 0) > 0,
          hasAnyStream: (cJ?.[dJ]?.length ?? 0) > 0,
          hasAnyView: sJ,
          fullStateOnlyBitmask: oZ(cJ?.[kJ]),
          unreliableBitmask: oZ(cJ?.[QJ]),
          streamBitmask: oZ(cJ?.[dJ]),
          names: nJ.names,
          types: nJ.types,
          tags: nJ.tags,
          encoders: nJ.encoders
        };
      return Object.defineProperty(ZJ, bJ, {
        value: PJ,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), PJ
    }

    function Zc(JJ, ZJ) {
      if (void 0 !== JJ.parentRef && ZJ(JJ.parentRef, JJ._parentIndex)) return !0;
      for (let cJ = JJ.extraParents; void 0 !== cJ; cJ = cJ.next)
        if (ZJ(cJ.ref, cJ.index)) return !0;
      return !1
    }
    const cc = (JJ, ZJ) => {
        JJ.isFieldUnreliable(ZJ) ? JJ.ensureUnreliableRecorder().record(ZJ, sJ.ADD) : JJ.record(ZJ, sJ.ADD)
      },
      ec = (JJ, ZJ) => JJ(ZJ);

    function sc(JJ, ZJ, cJ) {
      const eJ = JJ.refTarget;
      if (void 0 !== eJ[gJ]) {
        if (JJ.isPatchOnly) return;
        if (Array.isArray(eJ.items)) {
          const JJ = eJ.items;
          for (let eJ = 0, sJ = JJ.length; eJ < sJ; eJ++) void 0 !== JJ[eJ] && cJ(ZJ, eJ)
        } else if (void 0 !== eJ.journal)
          for (const [JJ, sJ] of eJ.journal.keyByIndex) eJ.$items.has(sJ) && cJ(ZJ, JJ);
        else if (void 0 !== eJ.$items)
          for (const JJ of eJ.$items.keys()) cJ(ZJ, JJ)
      } else {
        const sJ = JJ.metadata;
        if (!sJ) return;
        const nJ = sJ[HJ] ?? -1,
          WJ = sJ[GJ],
          PJ = JJ.encDescriptor.names;
        for (let JJ = 0; JJ <= nJ; JJ++) {
          const sJ = PJ[JJ];
          if (void 0 === sJ) continue;
          if (WJ && WJ.includes(JJ)) continue;
          const nJ = eJ[sJ];
          void 0 !== nJ && null !== nJ && cJ(ZJ, JJ)
        }
      }
    }

    function nc(JJ, ZJ, cJ, eJ) {
      ! function(JJ, ZJ, cJ) {
        if (!ZJ) return;
        const eJ = ZJ[tJ],
          sJ = !eJ._isSchema;
        let nJ;
        sJ ? (ZJ = eJ.parent, cJ = eJ.parentIndex, nJ = ZJ?.[tJ].metadata) : nJ = eJ.metadata;
        const WJ = (nJ?.[VJ]?.includes(cJ) ? bc : 0) | (nJ?.[kJ]?.includes(cJ) ? Ec : 0),
          PJ = eJ.flags & vc | WJ,
          xJ = JJ.flags;
        JJ.flags = xJ | PJ;
        PJ & ~xJ & Ec && (JJ.reset(), JJ.unreliableRecorder?.reset());
        const FJ = JJ.root?.types;
        if (!FJ?.hasFilters) return;
        const iJ = nJ?.[vJ]?.includes(cJ) ?? !1,
          hJ = nJ?.[dJ]?.includes(cJ) ?? !1,
          SJ = eJ.isFiltered || iJ || hJ;
        if (JJ.isFiltered = SJ, hJ && !sJ) {
          JJ.isStreamCollection = !0;
          const ZJ = HZ(JJ.ref);
          if (void 0 === ZJ.priority) {
            const JJ = mZ.getStreamPriority(nJ, cJ);
            void 0 !== JJ && (ZJ.priority = JJ)
          }
          JJ.root?.registerStream(JJ.ref)
        }
        if (SJ) {
          const ZJ = Pc(JJ);
          JJ.isVisibilitySharedWithParent = eJ.isFiltered && ZJ && !hJ && (!iJ || sJ && nJ[cJ].tag !== Ce)
        }
      }(JJ, ZJ, cJ), JJ.isFullStateOnly || (JJ.has() && JJ.root?.enqueueChangeTree(JJ), JJ.unreliableRecorder?.has() && JJ.root?.enqueueUnreliable(JJ), JJ.has() || JJ.unreliableRecorder?.has() || JJ.root?.enqueueChangeTree(JJ))
    }

    function Wc(JJ) {
      const ZJ = JJ.pendingFilterRefresh;
      for (let cJ = 0; cJ < ZJ.length; cJ++) {
        const JJ = ZJ[cJ];
        0 !== (JJ.flags & ac) && xc(JJ)
      }
      ZJ.length = 0
    }

    function Pc(JJ) {
      return JJ._isSchema || "string" !== typeof JJ.refTarget[gJ]
    }

    function xc(JJ) {
      JJ.flags &= ~ac;
      const ZJ = JJ.root;
      if (void 0 === ZJ || void 0 === JJ.parentRef) return;
      const cJ = Pc(JJ);
      let eJ = Rc(JJ, JJ.parentRef, JJ._parentIndex, cJ);
      for (let nJ = JJ.extraParents; void 0 !== nJ && eJ !== Sc; nJ = nJ.next) eJ |= Rc(JJ, nJ.ref, nJ.index, cJ);
      if (0 === eJ) return;
      JJ.isVisibilitySharedWithParent = 0 !== (eJ & hc);
      const sJ = 0 === (eJ & ic);
      sJ !== JJ.isFiltered && (JJ.isFiltered = sJ, sJ || JJ.isFullStateOnly || (JJ.forEachLiveWithCtx(JJ, cc), JJ.has() && ZJ.enqueueChangeTree(JJ), JJ.unreliableRecorder?.has() && ZJ.enqueueUnreliable(JJ)), JJ.forEachChildWithCtx(JJ, Cc))
    }
    const Fc = 1,
      ic = 2,
      hc = 4,
      Sc = Fc | ic | hc;

    function Rc(JJ, ZJ, cJ, eJ) {
      const sJ = ZJ[tJ];
      if (sJ.root !== JJ.root || ! function(JJ, ZJ, cJ) {
          const eJ = ZJ.refTarget;
          if (ZJ.isArray) {
            const ZJ = eJ.items,
              sJ = ZJ[cJ];
            if (void 0 !== sJ && sJ[tJ] === JJ) return !0;
            for (let cJ = 0, eJ = ZJ.length; cJ < eJ; cJ++) {
              const eJ = ZJ[cJ];
              if (void 0 !== eJ && eJ[tJ] === JJ) return !0
            }
            return !1
          }
          const sJ = ZJ.getValue(cJ);
          return void 0 !== sJ && sJ[tJ] === JJ
        }(JJ, sJ, cJ)) return 0;
      sJ.flags & ac && xc(sJ);
      let nJ = Fc;
      if (sJ._isSchema) {
        void 0 !== sJ.encDescriptor.tags[cJ] || sJ.isFieldStream(cJ) || (sJ.isFiltered ? eJ && (nJ |= hc) : nJ |= ic)
      } else if (sJ.isFiltered) {
        if (eJ && !sJ.isStreamCollection) {
          const JJ = sJ.parent?.[tJ];
          (JJ?._isSchema ? JJ.encDescriptor.tags[sJ.parentIndex] : void 0) !== Ce && (nJ |= hc)
        }
      } else nJ |= ic;
      return nJ
    }
    const Cc = (JJ, ZJ, cJ) => {
      xc(ZJ)
    };

    function tc(JJ, ZJ, cJ, eJ) {
      if (JJ.addParent(ZJ, eJ), !cJ) return;
      const sJ = cJ.add(JJ);
      cJ !== JJ.root && (JJ.root = cJ, nc(JJ, ZJ, eJ));
      const nJ = ZJ?.[tJ];
      if (void 0 !== nJ && void 0 !== nJ.subscribedViews && void 0 !== ZJ[gJ] && function(JJ, ZJ, cJ, eJ) {
          const sJ = JJ.subscribedViews;
          if (void 0 === sJ) return;
          const nJ = JJ.isStreamCollection,
            WJ = nJ ? JJ.ref : void 0,
            PJ = nJ ? void 0 : cJ[tJ];
          for (let xJ = 0, FJ = sJ.length; xJ < FJ; xJ++) {
            let JJ = sJ[xJ];
            for (; 0 !== JJ;) {
              const cJ = JJ & -JJ;
              JJ ^= cJ;
              const FJ = 32 * xJ + (31 - Math.clz32(cJ)),
                iJ = eJ.activeViews.get(FJ),
                hJ = iJ?.deref();
              void 0 !== hJ ? nJ ? VZ(WJ, FJ, ZJ) : void 0 !== PJ && hJ.markVisible(PJ) : sJ[xJ] &= ~cJ
            }
          }
        }(nJ, eJ, JJ.ref, cJ), sJ) {
        let ZJ = jc[Ic];
        void 0 === ZJ && (ZJ = {
          parentRef: void 0,
          root: void 0
        }, jc[Ic] = ZJ), ZJ.parentRef = JJ.ref, ZJ.root = cJ, Ic++, pc(JJ, ZJ, wc), Ic--
      }
    }

    function gc(JJ, ZJ, cJ) {
      JJ(ZJ, cJ)
    }

    function pc(JJ, ZJ, cJ) {
      const eJ = JJ.refTarget;
      if (eJ[gJ]) {
        if ("string" !== typeof eJ[gJ]) {
          const JJ = eJ.items;
          if (void 0 !== JJ)
            for (let eJ = 0, sJ = JJ.length; eJ < sJ; eJ++) {
              const sJ = JJ[eJ];
              sJ && cJ(ZJ, sJ[tJ], eJ)
            } else {
              const JJ = eJ.$items,
                sJ = eJ._collectionIndexes;
              for (const eJ of JJ.keys()) {
                const nJ = JJ.get(eJ);
                nJ && cJ(ZJ, nJ[tJ], sJ?.[eJ] ?? eJ)
              }
            }
        }
      } else {
        const sJ = JJ.metadata,
          nJ = sJ?.[aJ];
        if (!nJ) return;
        const WJ = JJ.encDescriptor.names;
        for (let JJ = 0, PJ = nJ.length; JJ < PJ; JJ++) {
          const sJ = nJ[JJ],
            PJ = eJ[WJ[sJ]];
          PJ && cJ(ZJ, PJ[tJ], sJ)
        }
      }
    }

    function qc(JJ, ZJ, cJ) {
      ZJ.root !== JJ ? ZJ.setRoot(JJ) : JJ.add(ZJ)
    }
    const jc = [];
    let Ic = 0;

    function wc(JJ, ZJ, cJ) {
      if (ZJ.root === JJ.root) return JJ.root.add(ZJ), void JJ.root.moveNextToParent(ZJ);
      ZJ.setParent(JJ.parentRef, JJ.root, cJ)
    }

    function Lc(JJ, ZJ, cJ) {
      const eJ = (3 & cJ) << 3;
      return cJ < 4 ? JJ >>> eJ & 255 : ZJ >>> eJ & 255
    }
    const Ac = (JJ, ZJ, cJ) => JJ(ZJ, cJ);
    const bc = 16,
      Ec = 32,
      Hc = 128,
      ac = 256,
      vc = bc | Ec;
    class zc {
      ref;
      refTarget;
      get isArray() {
        return this.refTarget !== this.ref
      }
      metadata;
      encDescriptor;
      root;
      parentRef;
      _parentIndex;
      extraParents;
      flags = 4;
      refCount = 0;
      _fullSyncGen = 0;
      _isSchema = !1;
      dirtyLow = 0;
      dirtyHigh = 0;
      opsLow = 0;
      opsHigh = 0;
      ops;
      collDirty;
      collPureOps;
      unreliableRecorder;
      paused = !1;
      changesNode;
      unreliableChangesNode;
      visibleViews;
      tagViews;
      subscribedViews;
      get isFiltered() {
        return 0 !== (1 & this.flags)
      }
      set isFiltered(JJ) {
        this.flags = JJ ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(JJ) {
        this.flags = JJ ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(JJ) {
        this.flags = JJ ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(JJ) {
        this.flags = JJ ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & bc)
      }
      set isPatchOnly(JJ) {
        this.flags = JJ ? this.flags | bc : this.flags & ~bc
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & Ec)
      }
      set isFullStateOnly(JJ) {
        this.flags = JJ ? this.flags | Ec : this.flags & ~Ec
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(JJ) {
        this.flags = JJ ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & Hc)
      }
      set needsRestage(JJ) {
        this.flags = JJ ? this.flags | Hc : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new XZ(this.metadata?.[HJ] ?? 0) : new UZ), this.unreliableRecorder
      }
      isFieldUnreliable(JJ) {
        const ZJ = this.encDescriptor;
        return !!ZJ.hasAnyUnreliable && (JJ < 32 ? 0 !== (ZJ.unreliableBitmask & 1 << JJ) : mZ.hasUnreliableAtIndex(this.metadata, JJ))
      }
      isFieldFullStateOnly(JJ) {
        if (this.isFullStateOnly) return !0;
        const ZJ = this.encDescriptor;
        return !!ZJ.hasAnyFullStateOnly && (JJ < 32 ? 0 !== (ZJ.fullStateOnlyBitmask & 1 << JJ) : mZ.hasFullStateOnlyAtIndex(this.metadata, JJ))
      }
      isFieldStream(JJ) {
        const ZJ = this.encDescriptor;
        return !!ZJ.hasAnyStream && (JJ < 32 ? 0 !== (ZJ.streamBitmask & 1 << JJ) : mZ.hasStreamAtIndex(this.metadata, JJ))
      }
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ;
        this.ref = JJ, this.refTarget = ZJ;
        const cJ = Jc(JJ);
        this.encDescriptor = cJ, this.metadata = cJ.metadata;
        const eJ = cJ.isSchema;
        if (this._isSchema = eJ, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, eJ) {
          const JJ = this.metadata?.[HJ] ?? 0;
          JJ > 7 && (this.ops = new Uint8Array(JJ + 1))
        } else this.collDirty = new Map
      }
      _opAt(JJ) {
        const ZJ = this.ops;
        if (void 0 !== ZJ) return ZJ[JJ];
        const cJ = (3 & JJ) << 3;
        return JJ < 4 ? this.opsLow >>> cJ & 255 : this.opsHigh >>> cJ & 255
      }
      _opPut(JJ, ZJ) {
        const cJ = this.ops;
        if (void 0 !== cJ) return void(cJ[JJ] = ZJ);
        const eJ = (3 & JJ) << 3,
          sJ = ~(255 << eJ);
        JJ < 4 ? this.opsLow = this.opsLow & sJ | ZJ << eJ : this.opsHigh = this.opsHigh & sJ | ZJ << eJ
      }
      _markDirty(JJ) {
        JJ < 32 ? this.dirtyLow |= 1 << JJ : this.dirtyHigh |= 1 << JJ - 32
      }
      record(JJ, ZJ) {
        if (this._isSchema) {
          const cJ = this._opAt(JJ);
          0 === cJ ? this._opPut(JJ, ZJ) : (cJ === sJ.DELETE || cJ === sJ.ADD && ZJ === sJ.DELETE_AND_ADD) && this._opPut(JJ, sJ.DELETE_AND_ADD), this._markDirty(JJ)
        } else {
          const cJ = this.collDirty,
            eJ = cJ.get(JJ);
          let nJ;
          nJ = void 0 === eJ ? ZJ : eJ === sJ.DELETE || eJ === sJ.ADD && ZJ === sJ.DELETE_AND_ADD ? sJ.DELETE_AND_ADD : eJ, cJ.set(JJ, nJ)
        }
      }
      recordDelete(JJ, ZJ) {
        this._isSchema ? (this._opPut(JJ, ZJ), this._markDirty(JJ)) : this.collDirty.set(JJ, ZJ)
      }
      recordRaw(JJ, ZJ) {
        this._isSchema ? (this._opPut(JJ, ZJ), this._markDirty(JJ)) : this.collDirty.set(JJ, ZJ)
      }
      recordPure(JJ) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, JJ])
      }
      operationAt(JJ) {
        if (this._isSchema) {
          const ZJ = this._opAt(JJ);
          return 0 === ZJ ? void 0 : ZJ
        }
        return this.collDirty.get(JJ)
      }
      setOperationAt(JJ, ZJ) {
        if (this._isSchema) this._opPut(JJ, ZJ);
        else {
          const cJ = this.collDirty;
          cJ.has(JJ) && cJ.set(JJ, ZJ)
        }
      }
      forEach(JJ) {
        this.forEachWithCtx(JJ, Ac)
      }
      forEachWithCtx(JJ, ZJ) {
        if (this._isSchema) {
          let cJ = this.dirtyLow,
            eJ = this.dirtyHigh;
          const sJ = this.ops;
          if (void 0 !== sJ) {
            for (; 0 !== cJ;) {
              const eJ = cJ & -cJ,
                nJ = 31 - Math.clz32(eJ);
              cJ ^= eJ, ZJ(JJ, nJ, sJ[nJ])
            }
            for (; 0 !== eJ;) {
              const cJ = eJ & -eJ,
                nJ = 31 - Math.clz32(cJ) + 32;
              eJ ^= cJ, ZJ(JJ, nJ, sJ[nJ])
            }
          } else {
            const eJ = this.opsLow,
              sJ = this.opsHigh;
            for (; 0 !== cJ;) {
              const nJ = cJ & -cJ,
                WJ = 31 - Math.clz32(nJ);
              cJ ^= nJ, ZJ(JJ, WJ, Lc(eJ, sJ, WJ))
            }
          }
          return
        }
        const cJ = this.collDirty,
          eJ = this.collPureOps;
        if (void 0 !== eJ && eJ.length > 0) {
          let sJ = 0,
            nJ = 0;
          for (const [WJ, PJ] of cJ) {
            for (; sJ < eJ.length && eJ[sJ][0] <= nJ;) {
              const cJ = eJ[sJ++][1];
              ZJ(JJ, -cJ, cJ)
            }
            ZJ(JJ, WJ, PJ), nJ++
          }
          for (; sJ < eJ.length;) {
            const cJ = eJ[sJ++][1];
            ZJ(JJ, -cJ, cJ)
          }
        } else
          for (const [sJ, nJ] of cJ) ZJ(JJ, sJ, nJ)
      }
      size() {
        return this._isSchema ? TZ(this.dirtyLow) + TZ(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
      }
      has() {
        return this._isSchema ? 0 !== (this.dirtyLow | this.dirtyHigh) : this.collDirty.size > 0 || void 0 !== this.collPureOps && this.collPureOps.length > 0
      }
      reset() {
        if (this._isSchema) return this.dirtyLow = 0, this.dirtyHigh = 0, void(void 0 !== this.ops ? this.ops.fill(0) : (this.opsLow = 0, this.opsHigh = 0));
        this.collDirty.clear(), void 0 !== this.collPureOps && (this.collPureOps.length = 0), this.flags &= -513
      }
      recycle() {
        if (void 0 !== this.root) throw new Error(`@colyseus/schema: cannot recycle an attached ChangeTree (${this.ref?.constructor?.name}). Remove the instance from its parent collection before releasing it to a pool.`);
        this.reset(), this.unreliableRecorder?.reset(), this.flags = 132, this._fullSyncGen = 0, this.parentRef = void 0, this._parentIndex = void 0, this.extraParents = void 0, this.changesNode = void 0, this.unreliableChangesNode = void 0, this.paused = !1, this.visibleViews = void 0, this.tagViews = void 0, this.subscribedViews = void 0
      }
      insertAt(JJ, ZJ) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const cJ = this.collDirty,
          eJ = new Map,
          nJ = !this.paused && !this.isFullStateOnly;
        if (JJ > 0)
          for (const [sJ, WJ] of cJ) sJ < JJ && eJ.set(sJ, WJ);
        if (nJ)
          for (let WJ = 0; WJ < ZJ; WJ++) eJ.set(JJ + WJ, sJ.ADD);
        for (const [sJ, WJ] of cJ) sJ >= JJ && eJ.set(sJ + ZJ, WJ);
        this.collDirty = eJ, nJ && this.root?.enqueueChangeTree(this)
      }
      removeAt(JJ, ZJ) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const cJ = this.collDirty,
          eJ = JJ + ZJ;
        let sJ = !1;
        for (const WJ of cJ.keys())
          if (WJ >= eJ) {
            sJ = !0;
            break
          } if (!sJ) {
          for (let ZJ = JJ; ZJ < eJ; ZJ++) cJ.delete(ZJ);
          return
        }
        const nJ = new Map;
        for (const [WJ, PJ] of cJ) WJ < JJ ? nJ.set(WJ, PJ) : WJ >= eJ && nJ.set(WJ - ZJ, PJ);
        this.collDirty = nJ
      }
      unshift(JJ) {
        this.insertAt(0, JJ)
      }
      setRoot(JJ) {
        ! function(JJ, ZJ) {
          JJ.root = ZJ;
          const cJ = ZJ.add(JJ);
          nc(JJ, JJ.parent, JJ.parentIndex), cJ && pc(JJ, ZJ, qc)
        }(this, JJ)
      }
      setParent(JJ, ZJ, cJ) {
        tc(this, JJ, ZJ, cJ)
      }
      forEachChild(JJ) {
        pc(this, JJ, gc)
      }
      forEachChildWithCtx(JJ, ZJ) {
        pc(this, JJ, ZJ)
      }
      forEachLive(JJ) {
        sc(this, JJ, ec)
      }
      forEachLiveWithCtx(JJ, ZJ) {
        sc(this, JJ, ZJ)
      }
      operation(JJ) {
        this.paused || this.isFullStateOnly || (this.recordPure(JJ), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(JJ, ZJ, cJ) {
        if (!this.paused && !this.isFieldFullStateOnly(JJ)) {
          if (this.isFieldUnreliable(JJ) && !this.isNew) {
            const eJ = this.ensureUnreliableRecorder();
            return cJ ? eJ.recordRaw(JJ, ZJ) : eJ.record(JJ, ZJ), void this.root?.enqueueUnreliable(this)
          }
          cJ ? this.recordRaw(JJ, ZJ) : this.record(JJ, ZJ), this.root?.enqueueChangeTree(this)
        }
      }
      change(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sJ.ADD;
        this._routeAndRecord(JJ, ZJ, !1)
      }
      indexedOperation(JJ, ZJ) {
        this._routeAndRecord(JJ, ZJ, !0)
      }
      getChange(JJ) {
        return this.operationAt(JJ)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(JJ) {
        const ZJ = this.paused;
        this.paused = !0;
        try {
          return JJ()
        } finally {
          this.paused = ZJ
        }
      }
      markDirty(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sJ.ADD;
        const cJ = this.paused;
        this.paused = !1;
        try {
          this.change(JJ, ZJ)
        } finally {
          this.paused = cJ
        }
      }
      getValue(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[SJ](JJ, ZJ)
      }
      delete(JJ, ZJ) {
        if (void 0 === JJ) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${JJ}'`)
          } catch (Ws) {
            console.warn(Ws)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(JJ)) return this.getValue(JJ);
        const cJ = this.isFieldUnreliable(JJ) && !this.isNew;
        cJ ? this.ensureUnreliableRecorder().recordDelete(JJ, ZJ ?? sJ.DELETE) : this.recordDelete(JJ, ZJ ?? sJ.DELETE);
        const eJ = this.getValue(JJ);
        return eJ && eJ[tJ] && this.root?.remove(eJ[tJ]), cJ ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), eJ
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[qJ]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[qJ]?.()
      }
      discard() {
        this._isSchema || this.refTarget[qJ]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const JJ = JJ => {
          if (JJ < 0) return;
          const ZJ = this.getValue(JJ);
          ZJ && ZJ[tJ] && ZJ[tJ].discardAll()
        };
        this.forEach(JJ), this.unreliableRecorder?.forEach(JJ), this.discard()
      }
      get changed() {
        return this.has() || (this.unreliableRecorder?.has() ?? !1)
      }
      get parent() {
        return this.parentRef
      }
      get parentIndex() {
        return this._parentIndex
      }
      addParent(JJ, ZJ) {
        ! function(JJ, ZJ, cJ) {
          if (JJ.parentRef) {
            if (JJ.parentRef[tJ] === ZJ[tJ]) return void(JJ._parentIndex = cJ);
            if (Zc(JJ, ((JJ, cJ) => JJ[tJ] === ZJ[tJ]))) return void(JJ._parentIndex = cJ)
          }
          void 0 === JJ.parentRef ? (JJ.parentRef = ZJ, JJ._parentIndex = cJ) : (JJ.extraParents = {
            ref: JJ.parentRef,
            index: JJ._parentIndex,
            next: JJ.extraParents
          }, JJ.parentRef = ZJ, JJ._parentIndex = cJ)
        }(this, JJ, ZJ)
      }
      setParentIndex(JJ, ZJ) {
        ! function(JJ, ZJ, cJ) {
          if (void 0 !== JJ.extraParents)
            if (JJ.parentRef[tJ] !== ZJ[tJ]) {
              for (let eJ = JJ.extraParents; void 0 !== eJ; eJ = eJ.next)
                if (eJ.ref[tJ] === ZJ[tJ]) return void(eJ.index = cJ)
            } else JJ._parentIndex = cJ;
          else JJ._parentIndex = cJ
        }(this, JJ, ZJ)
      }
      removeParent() {
        return function(JJ, ZJ) {
          if (JJ.parentRef && JJ.parentRef[tJ] === ZJ[tJ]) return JJ.extraParents ? (JJ.parentRef = JJ.extraParents.ref, JJ._parentIndex = JJ.extraParents.index, JJ.extraParents = JJ.extraParents.next) : (JJ.parentRef = void 0, JJ._parentIndex = void 0), !0;
          let cJ = JJ.extraParents,
            eJ = null;
          for (; cJ;) {
            if (cJ.ref[tJ] === ZJ[tJ]) return eJ ? eJ.next = cJ.next : JJ.extraParents = cJ.next, !0;
            eJ = cJ, cJ = cJ.next
          }
          return void 0 === JJ.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(JJ) {
        return function(JJ, ZJ) {
          if (void 0 !== JJ.parentRef && ZJ(JJ.parentRef, JJ._parentIndex)) return {
            ref: JJ.parentRef,
            index: JJ._parentIndex
          };
          for (let cJ = JJ.extraParents; void 0 !== cJ; cJ = cJ.next)
            if (ZJ(cJ.ref, cJ.index)) return {
              ref: cJ.ref,
              index: cJ.index
            }
        }(this, JJ)
      }
      hasParent(JJ) {
        return Zc(this, JJ)
      }
      indexInParent(JJ) {
        return function(JJ, ZJ) {
          if (JJ.parentRef && JJ.parentRef[tJ] === ZJ[tJ]) return JJ._parentIndex;
          for (let cJ = JJ.extraParents; void 0 !== cJ; cJ = cJ.next)
            if (cJ.ref[tJ] === ZJ[tJ]) return cJ.index
        }(this, JJ)
      }
      getAllParents() {
        return function(JJ) {
          const ZJ = [];
          JJ.parentRef && ZJ.push({
            ref: JJ.parentRef,
            index: JJ._parentIndex
          });
          let cJ = JJ.extraParents;
          for (; cJ;) ZJ.push({
            ref: cJ.ref,
            index: cJ.index
          }), cJ = cJ.next;
          return ZJ
        }(this)
      }
    }
    class Qc {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(JJ) {
        this.ref = JJ
      }
      change() {}
      delete() {}
      indexedOperation() {}
      operation() {}
      setParent() {}
      addParent() {}
      setParentIndex() {}
      removeParent() {
        return !1
      }
      getChange() {
        return 0
      }
      discard() {}
      discardAll() {}
      pause() {}
      resume() {}
      untracked(JJ) {
        return JJ()
      }
      markDirty() {}
      forEachChild(JJ) {
        const ZJ = this.ref;
        if (ZJ[gJ]) {
          if ("string" !== typeof ZJ[gJ])
            for (const [cJ, eJ] of ZJ.entries()) eJ && JJ(eJ[tJ], ZJ._collectionIndexes?.[cJ] ?? cJ);
          return
        }
        const cJ = ZJ.constructor,
          eJ = cJ?.[Symbol.metadata];
        if (!eJ) return;
        const sJ = eJ[aJ] ?? [];
        for (let nJ = 0; nJ < sJ.length; nJ++) {
          const cJ = sJ[nJ],
            WJ = ZJ[eJ[cJ].name];
          WJ && JJ(WJ[tJ], cJ)
        }
      }
      forEachChildWithCtx(JJ, ZJ) {
        this.forEachChild(((cJ, eJ) => ZJ(JJ, cJ, eJ)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function Vc(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ;
      var cJ;
      Object.defineProperty(JJ, tJ, {
        value: (cJ = ZJ, new Qc(cJ)),
        enumerable: !1,
        writable: !0
      })
    }

    function Gc(JJ, ZJ, cJ, eJ, nJ, WJ, xJ) {
      void 0 !== xJ ? xJ(ZJ, eJ, WJ) : "string" === typeof cJ ? ZZ[cJ]?.(ZJ, eJ, WJ) : null != cJ[Symbol.metadata] ? (ZZ.number(ZJ, eJ[PJ], WJ), (nJ & sJ.ADD) === sJ.ADD && JJ.tryEncodeTypeId(ZJ, cJ, eJ.constructor, WJ)) : ZZ.number(ZJ, eJ[PJ], WJ)
    }
    const kc = function(JJ, ZJ, cJ, eJ, nJ, WJ, PJ, xJ) {
        if (ZJ[WJ.offset++] = 255 & (eJ | nJ), nJ === sJ.DELETE) return;
        const FJ = cJ.encDescriptor,
          iJ = cJ.ref,
          hJ = iJ[wJ][eJ] ?? iJ[FJ.names[eJ]];
        Gc(JJ, ZJ, FJ.types[eJ], hJ, nJ, WJ, FJ.encoders[eJ])
      },
      dc = function(JJ, ZJ, cJ, eJ, nJ, WJ) {
        if (ZJ[WJ.offset++] = 255 & nJ, ZZ.number(ZJ, eJ, WJ), nJ === sJ.DELETE) return;
        const PJ = cJ.ref;
        if ((nJ & sJ.ADD) === sJ.ADD) {
          const JJ = PJ.$indexes.get(eJ);
          ZZ.string(ZJ, JJ, WJ)
        }
        Gc(JJ, ZJ, PJ[gJ], PJ[SJ](eJ), nJ, WJ)
      },
      Mc = function(JJ, ZJ, cJ, eJ, nJ, WJ) {
        if (ZJ[WJ.offset++] = 255 & nJ, ZZ.number(ZJ, eJ, WJ), nJ === sJ.DELETE) return;
        const PJ = cJ.ref;
        Gc(JJ, ZJ, PJ[gJ], PJ[SJ](eJ), nJ, WJ)
      },
      Yc = function(JJ, ZJ, cJ, eJ, nJ, WJ) {
        const PJ = cJ.ref;
        (nJ & sJ.ADD) === sJ.ADD && "function" === typeof PJ.set ? dc(JJ, ZJ, cJ, eJ, nJ, WJ) : Mc(JJ, ZJ, cJ, eJ, nJ, WJ)
      },
      uc = function(JJ, ZJ, cJ, eJ, nJ, WJ, xJ, FJ) {
        const iJ = cJ.refTarget,
          hJ = iJ[gJ],
          RJ = "string" !== typeof hJ;
        let CJ;
        if (FJ && cJ.isFiltered && RJ) {
          const JJ = iJ.tmpItems[eJ];
          if (!JJ) return;
          if (CJ = JJ[PJ], nJ === sJ.DELETE) nJ = sJ.DELETE_BY_REFID;
          else if ((nJ & sJ.ADD) === sJ.ADD) nJ = sJ.ADD_BY_REFID;
          else if ((nJ & sJ.MOVE) === sJ.MOVE) return
        } else if (nJ === sJ.DELETE && RJ) {
          const JJ = iJ.tmpItems[eJ];
          if (!JJ) return;
          CJ = JJ[PJ], nJ = sJ.DELETE_BY_REFID
        } else CJ = eJ;
        if (ZJ[WJ.offset++] = 255 & nJ, ZZ.number(ZJ, CJ, WJ), nJ === sJ.DELETE || nJ === sJ.DELETE_BY_REFID) return;
        Gc(JJ, ZJ, hJ, iJ[SJ](eJ, xJ), nJ, WJ)
      };

    function Oc(JJ, ZJ, cJ, eJ, nJ, WJ, xJ) {
      const FJ = JJ.resyncVisited;
      let iJ = FJ.get(JJ.currentRefId);
      if (void 0 === iJ && FJ.set(JJ.currentRefId, iJ = new Set), iJ.add(eJ), void 0 !== nJ && cJ === sJ.ADD && nJ !== WJ) {
        const cJ = nJ[PJ];
        void 0 !== cJ && (JJ.root.removeRef(cJ), xJ?.push({
          ref: ZJ,
          refId: JJ.currentRefId,
          op: sJ.DELETE,
          dynamicIndex: eJ,
          value: void 0,
          previousValue: nJ
        }))
      }
    }

    function Kc(JJ, ZJ, cJ, eJ) {
      const sJ = ZJ[PJ];
      if (void 0 === sJ || cJ.has(sJ)) return;
      cJ.add(sJ);
      const nJ = ZJ.constructor[Symbol.metadata],
        WJ = nJ?.[aJ];
      if (void 0 === WJ) return;
      const xJ = nJ[VJ];
      for (let PJ = 0; PJ < WJ.length; PJ++) {
        const sJ = WJ[PJ];
        if (void 0 !== xJ && xJ.includes(sJ)) continue;
        const FJ = nJ[sJ],
          iJ = ZJ[FJ.name];
        iJ && (ve.is(FJ.type) ? Kc(JJ, iJ, cJ, eJ) : lc(JJ, iJ, cJ, eJ))
      }
    }

    function lc(JJ, ZJ, cJ, eJ) {
      const nJ = ZJ[pJ] ?? ZJ,
        WJ = nJ[PJ];
      if (void 0 === WJ || cJ.has(WJ)) return;
      cJ.add(WJ);
      const xJ = JJ.resyncVisited.get(WJ);
      if (void 0 === xJ) return;
      const FJ = JJ.root;
      nJ[CJ](xJ, ((JJ, cJ) => {
        eJ?.push({
          ref: ZJ,
          refId: WJ,
          op: sJ.DELETE,
          dynamicIndex: cJ,
          value: void 0,
          previousValue: JJ
        });
        const nJ = JJ?.[PJ];
        void 0 !== nJ && FJ.removeRef(nJ)
      }), (ZJ => {
        ve.isSchema(ZJ) && Kc(JJ, ZJ, cJ, eJ)
      }))
    }
    const Nc = 1,
      yc = 2,
      Dc = 3,
      Bc = 4,
      rc = 5;

    function mc(JJ, ZJ, cJ, eJ, nJ, WJ, xJ, FJ, iJ) {
      const hJ = JJ.root;
      let SJ;
      if ((ZJ & sJ.DELETE) === sJ.DELETE) {
        const JJ = nJ?.[PJ];
        void 0 !== JJ && hJ.removeRef(JJ), ZJ !== sJ.DELETE_AND_ADD && cJ[RJ](eJ), SJ = void 0
      }
      if (ZJ === sJ.DELETE);
      else if ("string" === typeof WJ) SJ = jZ[WJ](xJ, FJ);
      else if (MZ(WJ)) SJ = function(JJ, ZJ, cJ) {
        return uZ(JJ, (0, jZ[JJ.wire])(ZJ, cJ))
      }(WJ.quantized, xJ, FJ);
      else if (ve.is(WJ)) {
        const cJ = jZ.number(xJ, FJ);
        if (SJ = hJ.refs.get(cJ), (ZJ & sJ.ADD) === sJ.ADD) {
          const eJ = JJ.getInstanceType(xJ, FJ, WJ);
          SJ || (SJ = JJ.createInstanceOfType(eJ)), hJ.addRef(cJ, SJ, SJ !== nJ || ZJ === sJ.DELETE_AND_ADD && SJ === nJ)
        }
      } else {
        const cJ = (CJ = Object.keys(WJ)[0], IZ[CJ]),
          eJ = jZ.number(xJ, FJ);
        null !== JJ.resyncVisited && function(JJ, ZJ) {
          const cJ = JJ.resyncVisited;
          cJ.has(ZJ) || cJ.set(ZJ, new Set)
        }(JJ, eJ);
        const RJ = hJ.refs.has(eJ) ? nJ || hJ.refs.get(eJ) : cJ.constructor.initializeForDecoder();
        if (SJ = RJ.clone(!0), SJ[gJ] = Object.values(WJ)[0], nJ) {
          let JJ = nJ[PJ];
          if (void 0 !== JJ && eJ !== JJ) {
            (ZJ & sJ.DELETE) !== sJ.DELETE && hJ.removeRef(JJ);
            const cJ = nJ.entries();
            let eJ;
            for (;
              (eJ = cJ.next()) && !eJ.done;) {
              const [ZJ, cJ] = eJ.value;
              "object" === typeof cJ && (JJ = cJ[PJ]), iJ?.push({
                ref: nJ,
                refId: JJ,
                op: sJ.DELETE,
                field: ZJ,
                value: void 0,
                previousValue: cJ
              })
            }
          }
        }
        hJ.addRef(eJ, SJ, RJ !== nJ || ZJ === sJ.DELETE_AND_ADD && RJ === nJ)
      }
      var CJ;
      return SJ
    }
    const fc = function(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = ZJ[cJ.offset++],
          WJ = eJ.constructor[Symbol.metadata],
          PJ = nJ >> 6 << 6,
          xJ = nJ % (PJ || 255),
          FJ = WJ[xJ];
        if (void 0 === FJ) return console.warn("@colyseus/schema: field not defined at", {
          index: xJ,
          ref: eJ.constructor.name,
          metadata: WJ
        }), -1;
        const iJ = !0 === FJ.deprecated,
          hJ = iJ ? void 0 : eJ[SJ](xJ),
          RJ = mc(JJ, PJ, eJ, xJ, hJ, FJ.type, ZJ, cJ, sJ);
        iJ || (null !== RJ && void 0 !== RJ && (eJ[FJ.name] = RJ), hJ !== RJ && sJ?.push({
          ref: eJ,
          refId: JJ.currentRefId,
          op: PJ,
          field: FJ.name,
          value: RJ,
          previousValue: hJ
        }))
      },
      Xc = function(JJ, ZJ, cJ, eJ, nJ) {
        const WJ = eJ[pJ] ?? eJ,
          PJ = ZJ[cJ.offset++];
        if (PJ === sJ.CLEAR) return JJ.removeChildRefs(WJ, nJ), void WJ.clear();
        const xJ = jZ.number(ZJ, cJ),
          FJ = WJ[gJ],
          iJ = WJ.constructor.COLLECTION_KIND;
        let hJ;
        (PJ & sJ.ADD) === sJ.ADD ? iJ === Nc ? (hJ = jZ.string(ZJ, cJ), WJ.setIndex(xJ, hJ)) : hJ = xJ : hJ = WJ.getIndex(xJ);
        const RJ = WJ[SJ](xJ),
          CJ = mc(JJ, PJ, eJ, xJ, RJ, FJ, ZJ, cJ, nJ);
        if (null !== JJ.resyncVisited && Oc(JJ, eJ, PJ, hJ, RJ, CJ, nJ), null !== CJ && void 0 !== CJ) switch (iJ) {
          case Nc:
            WJ.$items.set(hJ, CJ);
            break;
          case yc:
            WJ.$setAt(xJ, CJ, null !== JJ.resyncVisited && PJ === sJ.ADD ? sJ.REPLACE : PJ);
            break;
          case Dc:
          case Bc:
          case rc:
            WJ.$items.has(xJ) || (WJ.$items.set(xJ, CJ), "number" === typeof WJ.$refId && xJ >= WJ.$refId && (WJ.$refId = xJ + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${WJ.constructor?.name} \u2014 item at index ${xJ} was not stored.`)
        }
        RJ !== CJ && nJ?.push({
          ref: eJ,
          refId: JJ.currentRefId,
          op: PJ,
          dynamicIndex: hJ,
          value: CJ,
          previousValue: RJ
        })
      },
      Uc = function(JJ, ZJ, cJ, eJ, nJ) {
        const WJ = eJ[pJ] ?? eJ;
        let PJ, xJ = ZJ[cJ.offset++];
        if (xJ === sJ.CLEAR) return JJ.removeChildRefs(WJ, nJ), void WJ.clear();
        if (xJ === sJ.REVERSE) return void WJ.items.reverse();
        if (xJ === sJ.DELETE_BY_REFID) {
          const xJ = jZ.number(ZJ, cJ),
            FJ = JJ.root.refs.get(xJ);
          if (void 0 === FJ) return;
          if (JJ.root.removeRef(xJ), PJ = WJ.findIndex((JJ => JJ === FJ)), -1 === PJ) return;
          return WJ[RJ](PJ), void nJ?.push({
            ref: eJ,
            refId: JJ.currentRefId,
            op: sJ.DELETE,
            dynamicIndex: PJ,
            value: void 0,
            previousValue: FJ
          })
        }
        if (xJ === sJ.ADD_BY_REFID) {
          const eJ = jZ.number(ZJ, cJ),
            sJ = JJ.root.refs.get(eJ);
          sJ && (PJ = WJ.findIndex((JJ => JJ === sJ))), -1 !== PJ && void 0 !== PJ || (PJ = WJ.length)
        } else PJ = jZ.number(ZJ, cJ);
        const FJ = WJ[gJ];
        let iJ = PJ;
        const hJ = WJ.items[PJ],
          SJ = mc(JJ, xJ, eJ, PJ, hJ, FJ, ZJ, cJ, nJ);
        null !== JJ.resyncVisited && Oc(JJ, eJ, xJ, PJ, hJ, SJ, nJ), null !== SJ && void 0 !== SJ && SJ !== hJ && WJ.$setAt(PJ, SJ, null !== JJ.resyncVisited && xJ === sJ.ADD ? sJ.REPLACE : xJ), hJ !== SJ && nJ?.push({
          ref: eJ,
          refId: JJ.currentRefId,
          op: xJ,
          dynamicIndex: iJ,
          value: SJ,
          previousValue: hJ
        })
      };
    class Tc extends Error {}

    function oc(JJ, ZJ, cJ, eJ) {
      if (!(JJ instanceof ZJ)) throw new Tc(`a '${ZJ.name}' was expected, but '${JJ&&JJ.constructor.name}' was provided in ${cJ.constructor.name}#${eJ}`)
    }
    const Je = (JJ, ZJ) => {
        const cJ = JJ.toString(),
          eJ = ZJ.toString();
        return cJ < eJ ? -1 : cJ > eJ ? 1 : 0
      },
      Ze = {
        get: (JJ, ZJ) => "symbol" === typeof ZJ || isNaN(ZJ) ? Reflect.get(JJ, ZJ) : JJ.items[ZJ],
        set: (JJ, ZJ, cJ) => {
          if ("symbol" !== typeof ZJ && !isNaN(ZJ)) {
            if (void 0 === cJ || null === cJ) JJ.$deleteAt(ZJ);
            else {
              let eJ;
              if (cJ[tJ]) {
                oc(cJ, JJ[gJ], JJ, ZJ);
                const nJ = JJ.items[ZJ];
                JJ.isMovingItems ? (eJ = JJ.$wireIndex(Number(ZJ)), void 0 !== nJ ? cJ[tJ].isNew ? JJ[tJ].indexedOperation(eJ, sJ.MOVE_AND_ADD) : (JJ[tJ].getChange(eJ) & sJ.DELETE) === sJ.DELETE ? JJ[tJ].indexedOperation(eJ, sJ.DELETE_AND_MOVE) : JJ[tJ].indexedOperation(eJ, sJ.MOVE) : cJ[tJ].isNew && JJ[tJ].indexedOperation(eJ, sJ.ADD), cJ[tJ].setParent(JJ, JJ[tJ].root, eJ)) : eJ = JJ.$changeAt(Number(ZJ), cJ), void 0 !== nJ && nJ[tJ].root?.remove(nJ[tJ])
              } else eJ = JJ.$changeAt(Number(ZJ), cJ);
              JJ.items[ZJ] = cJ, void 0 !== eJ && (JJ.tmpItems[eJ] = cJ)
            }
            return !0
          }
          return Reflect.set(JJ, ZJ, cJ)
        },
        deleteProperty: (JJ, ZJ) => ("number" === typeof ZJ ? JJ.$deleteAt(ZJ) : delete JJ[ZJ], !0),
        has: (JJ, ZJ) => "symbol" === typeof ZJ || isNaN(Number(ZJ)) ? Reflect.has(JJ, ZJ) : Reflect.has(JJ.items, ZJ)
      };
    class ce {
      [tJ];
      [PJ];
      [pJ];
      [gJ];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[FJ] = uc;
      static[iJ] = Uc;
      static COLLECTION_KIND = yc;
      static[hJ](JJ, ZJ, cJ) {
        if (!cJ) return !0;
        const eJ = JJ[pJ] ?? JJ;
        return "string" === typeof eJ[gJ] || cJ.isChangeTreeVisible(eJ.tmpItems[ZJ]?.[tJ])
      }
      static is(JJ) {
        return Array.isArray(JJ) || void 0 !== JJ.array
      }
      static from(JJ) {
        return new ce(...Array.from(JJ))
      }
      constructor() {
        this[gJ] = void 0, this[pJ] = this;
        const JJ = new Proxy(this, Ze);
        return Object.defineProperty(this, tJ, {
          value: new zc(JJ, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), JJ
      }
      static initializeForDecoder() {
        const JJ = Object.create(ce.prototype);
        JJ.items = [], JJ.isMovingItems = !1, JJ._needsCompaction = !1, JJ[gJ] = void 0, JJ[pJ] = JJ;
        const ZJ = new Proxy(JJ, Ze);
        return Vc(JJ, ZJ), ZJ
      }
      set length(JJ) {
        0 === JJ ? this.clear() : JJ < this.items.length ? this.splice(JJ, this.length - JJ) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[tJ].pause()
      }
      resumeTracking() {
        this[tJ].resume()
      }
      untracked(JJ) {
        return this[tJ].untracked(JJ)
      }
      get isTrackingPaused() {
        return this[tJ].paused
      }
      push() {
        const JJ = this[pJ],
          ZJ = JJ.items,
          cJ = JJ.tmpItems,
          eJ = JJ[tJ],
          nJ = JJ[gJ];
        let WJ = cJ.length;
        for (let PJ = 0, xJ = arguments.length; PJ < xJ; PJ++, WJ++) {
          const xJ = PJ < 0 || arguments.length <= PJ ? void 0 : arguments[PJ];
          if (void 0 === xJ || null === xJ) return;
          "object" === typeof xJ && nJ && oc(xJ, nJ, JJ, PJ), eJ.indexedOperation(WJ, sJ.ADD), ZJ.push(xJ), cJ.push(xJ), xJ[tJ]?.setParent(this, eJ.root, WJ)
        }
        return WJ
      }
      pop() {
        const JJ = this[pJ],
          ZJ = JJ.tmpItems,
          cJ = JJ.deletedIndexes;
        let eJ = -1;
        for (let nJ = ZJ.length - 1; nJ >= 0; nJ--)
          if (!0 !== cJ[nJ]) {
            eJ = nJ;
            break
          } if (eJ < 0) return;
        const sJ = JJ.$isUnsentAdd(eJ);
        return JJ[tJ].delete(eJ), sJ ? JJ.$cancelAdd(eJ) : cJ[eJ] = !0, JJ.items.pop()
      }
      at(JJ) {
        return JJ < 0 && (JJ += this.length), this.items[JJ]
      }
      $wireIndex(JJ) {
        const ZJ = this.deletedIndexes;
        if (0 === ZJ.length) return JJ;
        const cJ = this.tmpItems;
        let eJ = 0;
        for (let sJ = 0; sJ < cJ.length; sJ++)
          if (!0 !== ZJ[sJ]) {
            if (eJ === JJ) return sJ;
            eJ++
          } return cJ.length + (JJ - eJ)
      }
      $isUnsentAdd(JJ) {
        const ZJ = this[tJ];
        return 0 === (576 & ZJ.flags) && !ZJ.paused && "string" !== typeof this[gJ] && ZJ.operationAt(JJ) === sJ.ADD
      }
      $cancelAdd(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const cJ = this[tJ],
          eJ = this.tmpItems[JJ];
        this.tmpItems.splice(JJ, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(JJ, 1), cJ.removeAt(JJ, 1);
        const sJ = eJ?.[tJ];
        void 0 !== sJ && void 0 === sJ.root && sJ.removeParent(this), ZJ && this.$reindexChildren(JJ)
      }
      $reindexChildren(JJ, ZJ) {
        if (!this[tJ].hasFilteredFields) return;
        if ("string" === typeof this[gJ]) return;
        const cJ = this.tmpItems,
          eJ = cJ.length;
        if (void 0 !== ZJ)
          for (; JJ < eJ && cJ[JJ] === ZJ[JJ];) JJ++;
        for (let sJ = JJ; sJ < eJ; sJ++) cJ[sJ]?.[tJ]?.setParentIndex(this, sJ)
      }
      $changeAt(JJ, ZJ) {
        if (void 0 === ZJ || null === ZJ) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[JJ] === ZJ) return;
        const cJ = void 0 !== this.items[JJ] ? "object" === typeof ZJ ? sJ.DELETE_AND_ADD : sJ.REPLACE : sJ.ADD,
          eJ = this.$wireIndex(JJ),
          nJ = this[tJ];
        return nJ.change(eJ, cJ), ZJ[tJ]?.setParent(this, nJ.root, eJ), eJ
      }
      $deleteAt(JJ, ZJ) {
        this[tJ].delete(this.$wireIndex(JJ), ZJ)
      }
      $setAt(JJ, ZJ, cJ) {
        cJ === sJ.ADD && void 0 !== this.items[JJ] ? this.items.splice(JJ, 0, ZJ) : cJ === sJ.DELETE_AND_MOVE ? (this.items.splice(JJ, 1), this.items[JJ] = ZJ) : (JJ > this.items.length && (this._needsCompaction = !0), this.items[JJ] = ZJ)
      }
      clear() {
        const JJ = this[pJ];
        if (0 === JJ.items.length) return;
        const ZJ = JJ[tJ];
        ZJ.forEachChild(((JJ, cJ) => {
          ZJ.root?.remove(JJ)
        })), ZJ.discard(), ZJ.operation(sJ.CLEAR), JJ.items.length = 0, JJ.tmpItems.length = 0
      } [jJ]() {
        const JJ = this[pJ] ?? this,
          ZJ = JJ[tJ];
        if (ZJ.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const cJ = JJ.items;
        for (let eJ = 0; eJ < cJ.length; eJ++) cJ[eJ]?.[jJ]?.();
        JJ.items.length = 0, JJ.tmpItems.length = 0, JJ.deletedIndexes.length = 0, ZJ.recycle(), JJ[PJ] = void 0
      }
      concat() {
        return new ce(...this.items.concat(...arguments))
      }
      join(JJ) {
        return this.items.join(JJ)
      }
      reverse() {
        const JJ = this[pJ],
          ZJ = JJ[tJ];
        if (ZJ.has() || JJ.deletedIndexes.length > 0) {
          const ZJ = JJ.items.slice().reverse();
          return this.clear(), this.push(...ZJ), this
        }
        return ZJ.operation(sJ.REVERSE), JJ.items.reverse(), JJ.tmpItems.reverse(), JJ.$reindexChildren(0), this
      }
      shift() {
        const JJ = this[pJ],
          ZJ = JJ.items;
        if (0 === ZJ.length) return;
        const cJ = JJ[tJ],
          eJ = JJ.deletedIndexes;
        let nJ = 0;
        for (; !0 === eJ[nJ];) nJ++;
        const WJ = JJ.$isUnsentAdd(nJ);
        return cJ.delete(nJ, sJ.DELETE), WJ ? JJ.$cancelAdd(nJ) : eJ[nJ] = !0, ZJ.shift()
      }
      slice(JJ, ZJ) {
        const cJ = new ce;
        return cJ.push(...this.items.slice(JJ, ZJ)), cJ
      }
      sort() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Je;
        const ZJ = this[pJ];
        ZJ.isMovingItems = !0;
        const cJ = ZJ[tJ];
        return ZJ.items.sort(JJ).forEach(((JJ, ZJ) => cJ.change(ZJ, sJ.REPLACE))), ZJ.tmpItems.sort(JJ), ZJ.$reindexChildren(0), ZJ.isMovingItems = !1, this
      }
      splice(JJ, ZJ) {
        const cJ = this[pJ],
          eJ = cJ[tJ],
          nJ = cJ.items,
          WJ = cJ.tmpItems,
          PJ = cJ.deletedIndexes,
          xJ = nJ.length,
          FJ = WJ.length;
        for (var iJ = arguments.length, hJ = new Array(iJ > 2 ? iJ - 2 : 0), SJ = 2; SJ < iJ; SJ++) hJ[SJ - 2] = arguments[SJ];
        const RJ = hJ.length,
          CJ = [];
        for (let sJ = 0; sJ < FJ; sJ++) !0 !== PJ[sJ] && CJ.push(sJ);
        let gJ;
        if (xJ > JJ) {
          void 0 === ZJ && (ZJ = xJ - JJ);
          for (let nJ = JJ; nJ < JJ + ZJ; nJ++) {
            const JJ = CJ[nJ],
              ZJ = cJ.$isUnsentAdd(JJ);
            eJ.delete(JJ, sJ.DELETE), ZJ ? (gJ ??= []).push(JJ) : PJ[JJ] = !0
          }
        } else ZJ = 0;
        if (RJ > 0) {
          const nJ = CJ[JJ] ?? xJ,
            FJ = Math.min(RJ, ZJ);
          for (let JJ = 0; JJ < FJ; JJ++) {
            const ZJ = nJ + JJ;
            let cJ;
            const xJ = void 0 !== gJ ? gJ.indexOf(ZJ) : -1; - 1 !== xJ ? (gJ.splice(xJ, 1), cJ = sJ.ADD) : cJ = PJ[ZJ] ? sJ.DELETE_AND_ADD : sJ.ADD, eJ.indexedOperation(ZJ, cJ), WJ[ZJ] = hJ[JJ], PJ[ZJ] = !1, hJ[JJ][tJ]?.setParent(this, eJ.root, ZJ)
          }
          const iJ = RJ - FJ;
          if (iJ > 0) {
            const JJ = nJ + FJ;
            eJ.insertAt(JJ, iJ);
            for (let ZJ = 0; ZJ < iJ; ZJ++) hJ[FJ + ZJ][tJ]?.setParent(this, eJ.root, JJ + ZJ);
            PJ.length > 0 && PJ.splice(JJ, 0, ...new Array(iJ).fill(!1)), WJ.splice(JJ, 0, ...hJ.slice(FJ)), cJ.$reindexChildren(JJ + iJ)
          }
        }
        if (void 0 !== gJ && gJ.length > 0) {
          for (let JJ = gJ.length - 1; JJ >= 0; JJ--) cJ.$cancelAdd(gJ[JJ], !1);
          cJ.$reindexChildren(gJ[0])
        }
        return eJ.root?.enqueueChangeTree(eJ), nJ.splice(JJ, ZJ, ...hJ)
      }
      unshift() {
        const JJ = this[pJ],
          ZJ = JJ[tJ];
        ZJ.unshift(arguments.length);
        for (let eJ = 0; eJ < arguments.length; eJ++)(eJ < 0 || arguments.length <= eJ ? void 0 : arguments[eJ])?.[tJ]?.setParent(this, ZJ.root, eJ);
        const cJ = JJ.deletedIndexes;
        return cJ.length > 0 && cJ.unshift(...new Array(arguments.length).fill(!1)), JJ.tmpItems.unshift(...arguments), JJ.$reindexChildren(arguments.length), JJ.items.unshift(...arguments)
      }
      indexOf(JJ, ZJ) {
        return this.items.indexOf(JJ, ZJ)
      }
      lastIndexOf(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(JJ, ZJ)
      }
      every(JJ, ZJ) {
        return this.items.every(JJ, ZJ)
      }
      some(JJ, ZJ) {
        return this.items.some(JJ, ZJ)
      }
      forEach(JJ, ZJ) {
        return this.items.forEach(JJ, ZJ)
      }
      map(JJ, ZJ) {
        return this.items.map(JJ, ZJ)
      }
      filter(JJ, ZJ) {
        return this.items.filter(JJ, ZJ)
      }
      reduce(JJ, ZJ) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(JJ, ZJ) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(JJ, ZJ) {
        return this.items.find(JJ, ZJ)
      }
      findIndex(JJ, ZJ) {
        return this.items.findIndex(JJ, ZJ)
      }
      fill(JJ, ZJ, cJ) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(JJ, ZJ, cJ) {
        throw new Error("ArraySchema#copyWithin() not implemented")
      }
      toString() {
        return this.items.toString()
      }
      toLocaleString() {
        return this.items.toLocaleString()
      } [Symbol.iterator]() {
        return this.items[Symbol.iterator]()
      }
      static get[Symbol.species]() {
        return ce
      } [Symbol.unscopables];
      entries() {
        return this.items.entries()
      }
      keys() {
        return this.items.keys()
      }
      values() {
        return this.items.values()
      }
      includes(JJ, ZJ) {
        return this.items.includes(JJ, ZJ)
      }
      flatMap(JJ, ZJ) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(JJ) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(JJ, ZJ) {
        const cJ = this.items.slice();
        return JJ < 0 && (JJ += this.length), cJ[JJ] = ZJ, new ce(...cJ)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(JJ) {
        return this.items.slice().sort(JJ)
      }
      toSpliced(JJ, ZJ) {
        for (var cJ = arguments.length, eJ = new Array(cJ > 2 ? cJ - 2 : 0), sJ = 2; sJ < cJ; sJ++) eJ[sJ - 2] = arguments[sJ];
        const nJ = this.items.slice();
        return nJ.splice.apply(nJ, arguments), nJ
      }
      shuffle() {
        return this.move((JJ => {
          let ZJ = this.items.length;
          for (; 0 != ZJ;) {
            let JJ = Math.floor(Math.random() * ZJ);
            ZJ--, [this[ZJ], this[JJ]] = [this[JJ], this[ZJ]]
          }
        }))
      }
      move(JJ) {
        return this.isMovingItems = !0, JJ(this), this.isMovingItems = !1, this
      } [SJ](JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const cJ = this[pJ] ?? this;
        return ZJ || cJ.deletedIndexes[JJ] ? cJ.items[JJ] : cJ.tmpItems[JJ] || cJ.items[JJ]
      } [RJ](JJ) {
        const ZJ = this[pJ] ?? this;
        ZJ.items[JJ] = void 0, ZJ._needsCompaction = !0
      } [qJ]() {
        const JJ = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, JJ), this.deletedIndexes.length = 0)
      } [IJ]() {
        const JJ = this[pJ] ?? this;
        JJ._needsCompaction && (JJ._needsCompaction = !1, JJ.items = JJ.items.filter((JJ => void 0 !== JJ)))
      } [CJ](JJ, ZJ, cJ) {
        const eJ = this[pJ] ?? this,
          sJ = eJ.items;
        let nJ = !1;
        for (let WJ = 0; WJ < sJ.length; WJ++) {
          const PJ = sJ[WJ];
          JJ.has(WJ) ? cJ(PJ) : (nJ = !0, ZJ(PJ, WJ), eJ[RJ](WJ))
        }
        nJ && eJ[IJ]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((JJ => "function" === typeof JJ.toJSON ? JJ.toJSON() : JJ))
      }
      clone(JJ) {
        let ZJ;
        return JJ ? (ZJ = new ce, ZJ.push(...this.items)) : ZJ = new ce(...this.map((JJ => JJ[tJ] ? JJ.clone() : JJ))), ZJ
      }
    }
    LZ("array", {
      constructor: ce
    });
    class ee {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(JJ) {
        const ZJ = this.indexByKey[JJ];
        return void 0 === ZJ ? void 0 : ZJ
      }
      assign(JJ) {
        const ZJ = this.nextIndex++;
        return this.indexByKey[JJ] = ZJ, this.keyByIndex.set(ZJ, JJ), ZJ
      }
      snapshot(JJ, ZJ) {
        (this.snapshots ??= new Map).set(JJ, ZJ)
      }
      forgetSnapshot(JJ) {
        this.snapshots?.delete(JJ)
      }
      snapshotAt(JJ) {
        return this.snapshots?.get(JJ)
      }
      setIndex(JJ, ZJ) {
        this.keyByIndex.set(JJ, ZJ), this.indexByKey[ZJ] = JJ
      }
      keyOf(JJ) {
        return this.keyByIndex.get(JJ)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [JJ] of this.snapshots) {
            const ZJ = this.keyByIndex.get(JJ);
            void 0 !== ZJ && (delete this.indexByKey[ZJ], this.keyByIndex.delete(JJ))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class se {
      [tJ];
      [PJ];
      childType;
      [gJ];
      $items = new Map;
      journal = new ee;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(JJ) {
        (this._stream ??= EZ()).maxPerTick = JJ
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(JJ) {
        (this._stream ??= EZ()).priority = JJ
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[FJ] = dc;
      static[iJ] = Xc;
      static COLLECTION_KIND = Nc;
      static[hJ](JJ, ZJ, cJ) {
        if (!cJ || "string" === typeof JJ[gJ]) return !0;
        const eJ = JJ[SJ](ZJ) ?? JJ.journal.snapshotAt(ZJ);
        return cJ.isChangeTreeVisible(eJ[tJ])
      }
      static is(JJ) {
        return void 0 !== JJ.map
      }
      constructor(JJ) {
        if (Object.defineProperty(this, tJ, {
            value: new zc(this),
            enumerable: !1,
            writable: !0
          }), this[gJ] = void 0, JJ)
          if (JJ instanceof Map || JJ instanceof se) JJ.forEach(((JJ, ZJ) => this.set(ZJ, JJ)));
          else
            for (const ZJ in JJ) this.set(ZJ, JJ[ZJ])
      }
      static initializeForDecoder() {
        const JJ = Object.create(se.prototype);
        return JJ.$items = new Map, JJ.journal = new ee, JJ[gJ] = void 0, Vc(JJ), JJ
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return se
      }
      set(JJ, ZJ) {
        if (void 0 === ZJ || null === ZJ) throw new Error(`MapSchema#set('${JJ}', ${ZJ}): trying to set ${ZJ} value on '${JJ}'.`);
        "object" === typeof ZJ && this[gJ] && oc(ZJ, this[gJ], this, JJ), JJ = JJ.toString();
        const cJ = this[tJ],
          eJ = void 0 !== ZJ[tJ],
          nJ = this.journal;
        let WJ, PJ = nJ.indexOf(JJ);
        if (void 0 !== PJ) {
          WJ = sJ.REPLACE;
          const cJ = this.$items.get(JJ);
          if (cJ === ZJ) return;
          eJ && (WJ = sJ.DELETE_AND_ADD, void 0 !== cJ && cJ[tJ].root?.remove(cJ[tJ])), void 0 !== nJ.snapshotAt(PJ) && nJ.forgetSnapshot(PJ)
        } else PJ = nJ.assign(JJ), WJ = sJ.ADD;
        return this.$items.set(JJ, ZJ), WJ === sJ.ADD && cJ.isStreamCollection ? void 0 !== cJ.root && aZ(this, cJ.root, PJ) : cJ.change(PJ, WJ), eJ && ZJ[tJ].setParent(this, cJ.root, PJ), this
      }
      get(JJ) {
        return this.$items.get(JJ)
      }
      getOrInsert(JJ, ZJ) {
        return this.$items.has(JJ) ? this.$items.get(JJ) : (this.set(JJ, ZJ), ZJ)
      }
      getOrInsertComputed(JJ, ZJ) {
        if (this.$items.has(JJ)) return this.$items.get(JJ);
        const cJ = ZJ(JJ);
        return this.set(JJ, cJ), cJ
      }
      delete(JJ) {
        if (!this.$items.has(JJ)) return !1;
        const ZJ = this.journal.indexOf(JJ),
          cJ = this.$items.get(JJ),
          eJ = this[tJ];
        if (eJ.isStreamCollection) {
          const sJ = eJ.root;
          let nJ = !1;
          return void 0 !== sJ && (nJ = vZ(this, sJ, this[PJ], ZJ)), void 0 !== cJ?.[tJ] && sJ?.remove(cJ[tJ]), this.$items.delete(JJ), nJ || this.journal.snapshot(ZJ, cJ), !0
        }
        return this.journal.snapshot(ZJ, cJ), eJ.delete(ZJ), this.$items.delete(JJ)
      }
      clear() {
        const JJ = this[tJ];
        JJ.discard(), JJ.forEachChild(((ZJ, cJ) => {
          JJ.root?.remove(ZJ)
        })), this.journal.reset(), this.$items.clear(), JJ.operation(sJ.CLEAR)
      } [jJ]() {
        const JJ = this[tJ];
        if (JJ.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((JJ => JJ?.[jJ]?.())), this.$items.clear(), this.journal.reset(), JJ.recycle(), this[PJ] = void 0
      }
      has(JJ) {
        return this.$items.has(JJ)
      }
      forEach(JJ) {
        this.$items.forEach(JJ)
      }
      entries() {
        return this.$items.entries()
      }
      keys() {
        return this.$items.keys()
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[tJ].pause()
      }
      resumeTracking() {
        this[tJ].resume()
      }
      untracked(JJ) {
        return this[tJ].untracked(JJ)
      }
      get isTrackingPaused() {
        return this[tJ].paused
      }
      setIndex(JJ, ZJ) {
        this.journal.setIndex(JJ, ZJ)
      }
      getIndex(JJ) {
        return this.journal.keyOf(JJ)
      } [SJ](JJ) {
        const ZJ = this.journal.keyOf(JJ);
        return void 0 !== ZJ ? this.$items.get(ZJ) : void 0
      } [RJ](JJ) {
        const ZJ = this.journal.keyOf(JJ);
        void 0 !== ZJ && (this.$items.delete(ZJ), this.journal.keyByIndex.delete(JJ))
      } [CJ](JJ, ZJ, cJ) {
        let eJ = null;
        if (this.$items.forEach(((sJ, nJ) => {
            JJ.has(nJ) ? cJ(sJ) : ((eJ ??= new Set).add(nJ), ZJ(sJ, nJ))
          })), null !== eJ) {
          eJ.forEach((JJ => {
            this.$items.delete(JJ), delete this.journal.indexByKey[JJ]
          }));
          const JJ = [];
          this.journal.keyByIndex.forEach(((ZJ, cJ) => {
            eJ.has(ZJ) && JJ.push(cJ)
          }));
          for (let ZJ = 0; ZJ < JJ.length; ZJ++) this.journal.keyByIndex.delete(JJ[ZJ])
        }
      } [qJ]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(JJ) {
        GZ(this, JJ)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (JJ => {
          let [ZJ, cJ] = JJ;
          return [ZJ, "function" === typeof cJ.toJSON ? cJ.toJSON() : cJ]
        })))
      }
      clone(JJ) {
        let ZJ;
        return JJ ? ZJ = Object.assign(new se, this) : (ZJ = new se, this.forEach(((JJ, cJ) => {
          JJ[tJ] ? ZJ.set(cJ, JJ.clone()) : ZJ.set(cJ, JJ)
        }))), ZJ
      }
    }
    LZ("map", {
      constructor: se
    });
    class ne {
      [tJ];
      [PJ];
      [gJ];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(JJ) {
        (this._stream ??= EZ()).maxPerTick = JJ
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(JJ) {
        (this._stream ??= EZ()).priority = JJ
      }
      static[FJ] = Mc;
      static[iJ] = Xc;
      static COLLECTION_KIND = Bc;
      static[hJ](JJ, ZJ, cJ) {
        return !cJ || "string" === typeof JJ[gJ] || cJ.isChangeTreeVisible((JJ[SJ](ZJ) ?? JJ.deletedItems[ZJ])[tJ])
      }
      static is(JJ) {
        return void 0 !== JJ.collection
      }
      constructor(JJ) {
        Object.defineProperty(this, tJ, {
          value: new zc(this),
          enumerable: !1,
          writable: !0
        }), this[gJ] = void 0, JJ && JJ.forEach((JJ => this.add(JJ)))
      }
      static initializeForDecoder() {
        const JJ = Object.create(ne.prototype);
        return JJ.$items = new Map, JJ.deletedItems = {}, JJ.$refId = 0, JJ[gJ] = void 0, Vc(JJ), JJ
      }
      add(JJ) {
        const ZJ = this.$refId++,
          cJ = this[tJ];
        return this.$items.set(ZJ, JJ), cJ.isStreamCollection ? void 0 !== cJ.root && aZ(this, cJ.root, ZJ) : cJ.change(ZJ), void 0 !== JJ[tJ] && JJ[tJ].setParent(this, cJ.root, ZJ), ZJ
      }
      at(JJ) {
        const ZJ = Array.from(this.$items.keys())[JJ];
        return this.$items.get(ZJ)
      }
      entries() {
        return this.$items.entries()
      }
      delete(JJ) {
        const ZJ = this.$items.entries();
        let cJ, eJ;
        for (;
          (eJ = ZJ.next()) && !eJ.done;)
          if (JJ === eJ.value[1]) {
            cJ = eJ.value[0];
            break
          } if (void 0 === cJ) return !1;
        const sJ = this[tJ];
        if (sJ.isStreamCollection) {
          const JJ = sJ.root,
            ZJ = this.$items.get(cJ);
          return void 0 !== JJ && vZ(this, JJ, this[PJ], cJ), void 0 !== ZJ?.[tJ] && JJ?.remove(ZJ[tJ]), this.deletedItems[cJ] = ZJ, this.$items.delete(cJ)
        }
        return this.deletedItems[cJ] = sJ.delete(cJ), this.$items.delete(cJ)
      }
      clear() {
        const JJ = this[tJ];
        JJ.discard(), JJ.forEachChild(((ZJ, cJ) => {
          JJ.root?.remove(ZJ)
        })), this.$items.clear(), JJ.operation(sJ.CLEAR)
      } [jJ]() {
        const JJ = this[tJ];
        if (JJ.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((JJ => JJ?.[jJ]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, JJ.recycle(), this[PJ] = void 0
      }
      has(JJ) {
        return Array.from(this.$items.values()).some((ZJ => ZJ === JJ))
      }
      forEach(JJ) {
        this.$items.forEach(((ZJ, cJ, eJ) => JJ(ZJ, cJ, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[tJ].pause()
      }
      resumeTracking() {
        this[tJ].resume()
      }
      untracked(JJ) {
        return this[tJ].untracked(JJ)
      }
      get isTrackingPaused() {
        return this[tJ].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(JJ, ZJ) {}
      getIndex(JJ) {
        return JJ
      } [SJ](JJ) {
        return this.$items.get(JJ)
      } [RJ](JJ) {
        this.$items.delete(JJ)
      } [CJ](JJ, ZJ, cJ) {
        let eJ = null;
        if (this.$items.forEach(((sJ, nJ) => {
            JJ.has(nJ) ? cJ(sJ) : ((eJ ??= []).push(nJ), ZJ(sJ, nJ))
          })), null !== eJ)
          for (let sJ = 0; sJ < eJ.length; sJ++) this[RJ](eJ[sJ])
      } [qJ]() {
        for (const JJ in this.deletedItems) delete this.deletedItems[JJ]
      }
      _dropView(JJ) {
        GZ(this, JJ)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const JJ = [];
        return this.forEach(((ZJ, cJ) => {
          JJ.push("function" === typeof ZJ.toJSON ? ZJ.toJSON() : ZJ)
        })), JJ
      }
      clone(JJ) {
        let ZJ;
        return JJ ? ZJ = Object.assign(new ne, this) : (ZJ = new ne, this.forEach((JJ => {
          JJ[tJ] ? ZJ.add(JJ.clone()) : ZJ.add(JJ)
        }))), ZJ
      }
    }
    LZ("collection", {
      constructor: ne
    });
    class We {
      [tJ];
      [PJ];
      [gJ];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(JJ) {
        (this._stream ??= EZ()).maxPerTick = JJ
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(JJ) {
        (this._stream ??= EZ()).priority = JJ
      }
      static[FJ] = Mc;
      static[iJ] = Xc;
      static COLLECTION_KIND = Dc;
      static[hJ](JJ, ZJ, cJ) {
        return !cJ || "string" === typeof JJ[gJ] || cJ.isVisible((JJ[SJ](ZJ) ?? JJ.deletedItems[ZJ])[tJ])
      }
      static is(JJ) {
        return void 0 !== JJ.set
      }
      constructor(JJ) {
        Object.defineProperty(this, tJ, {
          value: new zc(this),
          enumerable: !1,
          writable: !0
        }), this[gJ] = void 0, JJ && JJ.forEach((JJ => this.add(JJ)))
      }
      static initializeForDecoder() {
        const JJ = Object.create(We.prototype);
        return JJ.$items = new Map, JJ.deletedItems = {}, JJ.$refId = 0, JJ[gJ] = void 0, Vc(JJ), JJ
      }
      add(JJ) {
        if (this.has(JJ)) return !1;
        const ZJ = this.$refId++,
          cJ = this[tJ];
        return this.$items.set(ZJ, JJ), cJ.isStreamCollection ? void 0 !== cJ.root && aZ(this, cJ.root, ZJ) : cJ.change(ZJ, sJ.ADD), void 0 !== JJ[tJ] && JJ[tJ].setParent(this, cJ.root, ZJ), ZJ
      }
      entries() {
        return this.$items.entries()
      }
      delete(JJ) {
        const ZJ = this.$items.entries();
        let cJ, eJ;
        for (;
          (eJ = ZJ.next()) && !eJ.done;)
          if (JJ === eJ.value[1]) {
            cJ = eJ.value[0];
            break
          } if (void 0 === cJ) return !1;
        const sJ = this[tJ];
        if (sJ.isStreamCollection) {
          const JJ = sJ.root,
            ZJ = this.$items.get(cJ);
          return void 0 !== JJ && vZ(this, JJ, this[PJ], cJ), void 0 !== ZJ?.[tJ] && JJ?.remove(ZJ[tJ]), this.deletedItems[cJ] = ZJ, this.$items.delete(cJ)
        }
        return this.deletedItems[cJ] = sJ.delete(cJ), this.$items.delete(cJ)
      }
      clear() {
        const JJ = this[tJ];
        JJ.discard(), this.$items.clear(), JJ.operation(sJ.CLEAR)
      } [jJ]() {
        const JJ = this[tJ];
        if (JJ.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((JJ => JJ?.[jJ]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, JJ.recycle(), this[PJ] = void 0
      }
      has(JJ) {
        const ZJ = this.$items.values();
        let cJ, eJ = !1;
        for (;
          (cJ = ZJ.next()) && !cJ.done;)
          if (JJ === cJ.value) {
            eJ = !0;
            break
          } return eJ
      }
      forEach(JJ) {
        this.$items.forEach(((ZJ, cJ, eJ) => JJ(ZJ, cJ, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[tJ].pause()
      }
      resumeTracking() {
        this[tJ].resume()
      }
      untracked(JJ) {
        return this[tJ].untracked(JJ)
      }
      get isTrackingPaused() {
        return this[tJ].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(JJ, ZJ) {}
      getIndex(JJ) {
        return JJ
      } [SJ](JJ) {
        return this.$items.get(JJ)
      } [RJ](JJ) {
        this.$items.delete(JJ)
      } [CJ](JJ, ZJ, cJ) {
        let eJ = null;
        if (this.$items.forEach(((sJ, nJ) => {
            JJ.has(nJ) ? cJ(sJ) : ((eJ ??= []).push(nJ), ZJ(sJ, nJ))
          })), null !== eJ)
          for (let sJ = 0; sJ < eJ.length; sJ++) this[RJ](eJ[sJ])
      } [qJ]() {
        for (const JJ in this.deletedItems) delete this.deletedItems[JJ]
      }
      _dropView(JJ) {
        GZ(this, JJ)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const JJ = [];
        return this.forEach(((ZJ, cJ) => {
          JJ.push("function" === typeof ZJ.toJSON ? ZJ.toJSON() : ZJ)
        })), JJ
      }
      clone(JJ) {
        let ZJ;
        return JJ ? ZJ = Object.assign(new We, this) : (ZJ = new We, this.forEach((JJ => {
          JJ[tJ] ? ZJ.add(JJ.clone()) : ZJ.add(JJ)
        }))), ZJ
      }
    }
    LZ("set", {
      constructor: We
    });
    class Pe {
      [tJ];
      [PJ];
      [gJ];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(JJ) {
        (this._stream ??= EZ()).maxPerTick = JJ
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(JJ) {
        (this._stream ??= EZ()).priority = JJ
      }
      static $isStream = !0;
      static[FJ] = Mc;
      static[iJ] = Xc;
      static COLLECTION_KIND = rc;
      static[hJ](JJ, ZJ, cJ) {
        if (!cJ) return !0;
        const eJ = JJ[SJ](ZJ);
        return void 0 !== eJ && cJ.isVisible(eJ[tJ])
      }
      static is(JJ) {
        return JJ && void 0 !== JJ.stream
      }
      constructor() {
        Object.defineProperty(this, tJ, {
          value: new zc(this),
          enumerable: !1,
          writable: !0
        }), this[gJ] = void 0
      }
      static initializeForDecoder() {
        const JJ = Object.create(Pe.prototype);
        return JJ.$items = new Map, JJ.$nextPosition = 0, JJ._itemIndex = new Map, JJ[gJ] = void 0, Vc(JJ), JJ
      }
      add(JJ) {
        if (this._itemIndex.has(JJ)) return -1;
        const ZJ = this.$nextPosition++;
        this.$items.set(ZJ, JJ), this._itemIndex.set(JJ, ZJ);
        const cJ = this[tJ].root;
        return void 0 !== JJ[tJ] && JJ[tJ].setParent(this, cJ, ZJ), void 0 !== cJ && aZ(this, cJ, ZJ), ZJ
      }
      remove(JJ) {
        const ZJ = this._itemIndex.get(JJ);
        if (void 0 === ZJ) return !1;
        this._itemIndex.delete(JJ), this.$items.delete(ZJ);
        const cJ = this[tJ].root;
        return void 0 !== cJ && (vZ(this, cJ, this[PJ], ZJ), void 0 !== JJ[tJ] && cJ.remove(JJ[tJ])), !0
      }
      has(JJ) {
        return this._itemIndex.has(JJ)
      }
      clear() {
        const JJ = this[tJ].root;
        if (void 0 !== JJ) {
          ! function(JJ, ZJ, cJ) {
            const eJ = JJ._stream;
            if (void 0 !== eJ) {
              eJ.broadcastPending.clear();
              for (const JJ of eJ.sentBroadcast) eJ.broadcastDeletes.add(JJ);
              eJ.sentBroadcast.clear(), ZJ.forEachActiveView((JJ => {
                eJ.pendingByView.get(JJ.id)?.clear();
                const ZJ = eJ.sentByView.get(JJ.id);
                if (void 0 !== ZJ && ZJ.size > 0) {
                  let eJ = JJ.changes.get(cJ);
                  void 0 === eJ && (eJ = new Map, JJ.changes.set(cJ, eJ));
                  for (const JJ of ZJ) eJ.set(JJ, sJ.DELETE);
                  ZJ.clear()
                }
              }))
            }
          }(this, JJ, this[PJ]);
          for (const ZJ of this.$items.values()) void 0 !== ZJ[tJ] && JJ.remove(ZJ[tJ])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(JJ) {
        for (const [ZJ, cJ] of this.$items) JJ(cJ, ZJ, this)
      }
      values() {
        return this.$items.values()
      }
      entries() {
        return this.$items.entries()
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      get length() {
        return this.$items.size
      }
      setIndex(JJ, ZJ) {}
      getIndex(JJ) {
        return JJ
      } [SJ](JJ) {
        return this.$items.get(JJ)
      } [RJ](JJ) {
        const ZJ = this.$items.get(JJ);
        void 0 !== ZJ && (this._itemIndex.delete(ZJ), this.$items.delete(JJ))
      } [CJ]() {} [qJ]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const JJ = [];
        return this.forEach((ZJ => {
          JJ.push("function" === typeof ZJ?.toJSON ? ZJ.toJSON() : ZJ)
        })), JJ
      }
      clone(JJ) {
        if (JJ) {
          return Object.assign(new Pe, this)
        }
        const ZJ = new Pe;
        return ZJ.maxPerTick = this.maxPerTick, this.forEach((JJ => {
          ZJ.add("function" === typeof JJ?.clone ? JJ.clone() : JJ)
        })), ZJ
      }
      _dropView(JJ) {
        GZ(this, JJ)
      }
      _unregister() {}
    }
    LZ("stream", {
      constructor: Pe
    });
    class xe {
      [LJ] = !0;
      _type;
      _default = void 0;
      _hasDefault = !1;
      _view = void 0;
      _unreliable = !1;
      _patchOnly = !1;
      _deprecated = !1;
      _deprecatedThrows = !0;
      _fullStateOnly = !1;
      _stream = !1;
      _optional = !1;
      _noSync = !1;
      _streamPriority = void 0;
      constructor(JJ) {
        this._type = JJ
      }
      default (JJ) {
        return this._default = JJ, this._hasDefault = !0, this
      }
      view(JJ) {
        return this._view = JJ ?? -1, this
      }
      unreliable() {
        return this._unreliable = !0, this
      }
      patchOnly() {
        return this._patchOnly = !0, this
      }
      fullStateOnly() {
        return this._fullStateOnly = !0, this
      }
      noSync() {
        return this._noSync = !0, this
      }
      stream() {
        const JJ = this._type;
        if (JJ && "object" === typeof JJ && void 0 !== JJ.array) throw new Error(bZ);
        return this._stream = !0, this
      }
      priority(JJ) {
        return this._streamPriority = JJ, this
      }
      deprecated() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = JJ, this
      }
      optional() {
        return this._optional = !0, this
      }
      toDefinition() {
        return {
          type: this._type,
          default: this._default,
          hasDefault: this._hasDefault,
          view: this._view,
          unreliable: this._unreliable,
          patchOnly: this._patchOnly,
          deprecated: this._deprecated,
          deprecatedThrows: this._deprecatedThrows,
          fullStateOnly: this._fullStateOnly,
          stream: this._stream,
          optional: this._optional,
          noSync: this._noSync,
          streamPriority: this._streamPriority
        }
      }
    }

    function Fe(JJ) {
      return null != JJ && !0 === JJ[LJ]
    }

    function ie(JJ) {
      return () => new xe(JJ)
    }

    function he(JJ) {
      if (Fe(JJ)) {
        const ZJ = JJ._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof ZJ?`use the type name instead: t.array("${ZJ}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return JJ
    }

    function Se(JJ) {
      return new xe({
        quantized: dZ(JJ)
      })
    }
    const Re = Object.freeze({
        string: ie("string"),
        number: ie("number"),
        boolean: ie("boolean"),
        int8: ie("int8"),
        uint8: ie("uint8"),
        int16: ie("int16"),
        uint16: ie("uint16"),
        int32: ie("int32"),
        uint32: ie("uint32"),
        int64: ie("int64"),
        uint64: ie("uint64"),
        float32: ie("float32"),
        float64: ie("float64"),
        bigint64: ie("bigint64"),
        biguint64: ie("biguint64"),
        ref: JJ => new xe(JJ),
        array: JJ => new xe({
          array: he(JJ)
        }),
        map: JJ => new xe({
          map: he(JJ)
        }),
        set: JJ => new xe({
          set: he(JJ)
        }),
        collection: JJ => new xe({
          collection: he(JJ)
        }),
        stream: JJ => {
          const ZJ = new xe({
            stream: he(JJ)
          });
          return ZJ._stream = !0, ZJ
        },
        quantized: Se,
        angle: JJ => Se({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: JJ?.bits ?? 16
        })
      }),
      Ce = -1;

    function te(JJ) {
      return KZ.register(JJ), JJ
    }

    function ge() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ce;
      return function(ZJ, cJ) {
        const eJ = mZ.initialize(ZJ.constructor);
        mZ.setTag(eJ, cJ, JJ)
      }
    }

    function pe(JJ, ZJ) {
      const cJ = mZ.initialize(JJ.constructor);
      mZ.setUnreliable(cJ, ZJ)
    }

    function qe(JJ, ZJ) {
      const cJ = mZ.initialize(JJ.constructor);
      mZ.setPatchOnly(cJ, ZJ)
    }

    function je(JJ, ZJ) {
      const cJ = mZ.initialize(JJ.constructor);
      mZ.setFullStateOnly(cJ, ZJ)
    }

    function Ie(JJ, ZJ) {
      return function(cJ, eJ) {
        const sJ = cJ.constructor;
        if (!JJ) throw new Error(`${sJ.name}: @type() reference provided for "${eJ}" is undefined. Make sure you don't have any circular dependencies.`);
        JJ = NZ(JJ, `${sJ.name}.${eJ}`), KZ.register(sJ);
        const nJ = Object.getPrototypeOf(sJ)[Symbol.metadata],
          WJ = mZ.initialize(sJ);
        let PJ = WJ[eJ];
        if (void 0 !== WJ[PJ]) {
          if (WJ[PJ].deprecated) return;
          if (void 0 !== WJ[PJ].type) {
            const JJ = new Error(`@colyseus/schema: Duplicate '${eJ}' definition on '${sJ.name}'.\nCheck @type() annotation`);
            throw new Error(`${JJ.message} ${JJ.stack.split("\n")[4].trim()}`)
          }
        } else PJ = WJ[HJ] ?? (nJ && nJ[HJ]) ?? -1, PJ++;
        if (ZJ && ZJ.manual) mZ.addField(WJ, PJ, eJ, JJ, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: ZJ,
            childType: cJ
          } = lZ(JJ);
          mZ.addField(WJ, PJ, eJ, JJ, Le(eJ, PJ, cJ, ZJ))
        }
        WJ[AJ][eJ] && Object.defineProperty(cJ, eJ, WJ[AJ][eJ]), ("string" === typeof JJ || MZ(JJ)) && (WJ[EJ] || Object.defineProperty(WJ, EJ, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), WJ[EJ][PJ] = "string" === typeof JJ ? ZZ[JJ] : OZ(JJ.quantized))
      }
    }
    const we = {
      number: "number",
      int8: "number",
      uint8: "number",
      int16: "number",
      uint16: "number",
      int32: "number",
      uint32: "number",
      int64: "number",
      uint64: "number",
      float32: "number",
      float64: "number",
      bigint64: "bigint",
      biguint64: "bigint",
      string: "string",
      boolean: "boolean"
    };

    function Le(JJ, ZJ, cJ, eJ) {
      let nJ;
      return nJ = eJ ? function(JJ, ZJ, cJ, eJ) {
        const nJ = eJ.constructor === ce,
          WJ = eJ.constructor === se;
        return function(JJ) {
          const eJ = this[wJ],
            PJ = eJ[ZJ];
          if (JJ !== PJ) {
            if (void 0 !== JJ && null !== JJ) {
              if (!nJ || JJ instanceof ce)
                if (!WJ || JJ instanceof se) JJ[gJ] = cJ;
                else {
                  const ZJ = new se;
                  if (ZJ[gJ] = cJ, JJ instanceof Map) JJ.forEach(((JJ, cJ) => ZJ.set(cJ, JJ)));
                  else
                    for (const cJ in JJ) ZJ.set(cJ, JJ[cJ]);
                  JJ = ZJ
                }
              else {
                const ZJ = new ce;
                ZJ[gJ] = cJ, ZJ.push(...JJ), JJ = ZJ
              }
              const eJ = this[tJ],
                FJ = this.constructor;
              void 0 !== PJ && null !== PJ && PJ[tJ] ? (eJ.root?.remove(PJ[tJ]), FJ[xJ](eJ, ZJ, sJ.DELETE_AND_ADD)) : FJ[xJ](eJ, ZJ, sJ.ADD), JJ[tJ]?.setParent(this, eJ.root, ZJ)
            } else void 0 !== PJ && null !== PJ && this[tJ].delete(ZJ);
            eJ[ZJ] = JJ
          }
        }
      }(0, ZJ, cJ, eJ) : "string" === typeof cJ ? function(JJ, ZJ, cJ) {
        const eJ = we[cJ],
          nJ = "string" === cJ,
          WJ = "boolean" === cJ;
        return function(cJ) {
          const PJ = this[wJ],
            FJ = PJ[ZJ];
          if (cJ !== FJ) {
            if (void 0 !== cJ && null !== cJ) {
              if (!WJ && void 0 !== eJ && typeof cJ !== eJ && (!nJ || null !== cJ)) {
                const ZJ = cJ && cJ.constructor ? ` (${cJ.constructor.name})` : "";
                throw new Tc(`a '${eJ}' was expected, but '${JSON.stringify(cJ)}'${ZJ} was provided in ${this.constructor.name}#${JJ}`)
              }
              this.constructor[xJ](this[tJ], ZJ, sJ.ADD)
            } else void 0 !== FJ && null !== FJ && this[tJ].delete(ZJ);
            PJ[ZJ] = cJ
          }
        }
      }(JJ, ZJ, cJ) : MZ(cJ) ? function(JJ, ZJ, cJ) {
        return function(eJ) {
          const nJ = this[wJ],
            WJ = nJ[ZJ];
          if (void 0 !== eJ && null !== eJ) {
            if ("number" !== typeof eJ) throw new Tc(`a 'number' was expected, but '${JSON.stringify(eJ)}' was provided in ${this.constructor.name}#${JJ}`);
            if ((eJ = uZ(cJ, YZ(cJ, eJ))) === WJ) return;
            this.constructor[xJ](this[tJ], ZJ, sJ.ADD)
          } else {
            if (eJ === WJ) return;
            void 0 !== WJ && null !== WJ && this[tJ].delete(ZJ)
          }
          nJ[ZJ] = eJ
        }
      }(JJ, ZJ, cJ.quantized) : function(JJ, ZJ, cJ) {
        return function(eJ) {
          const nJ = this[wJ],
            WJ = nJ[ZJ];
          if (eJ !== WJ) {
            if (void 0 !== eJ && null !== eJ) {
              oc(eJ, cJ, this, JJ);
              const nJ = this[tJ],
                PJ = this.constructor;
              void 0 !== WJ && null !== WJ && WJ[tJ] ? (nJ.root?.remove(WJ[tJ]), PJ[xJ](nJ, ZJ, sJ.DELETE_AND_ADD)) : PJ[xJ](nJ, ZJ, sJ.ADD), eJ[tJ]?.setParent(this, nJ.root, ZJ)
            } else void 0 !== WJ && null !== WJ && this[tJ].delete(ZJ);
            nJ[ZJ] = eJ
          }
        }
      }(JJ, ZJ, cJ), {
        get: function() {
          return this[wJ][ZJ]
        },
        set: nJ,
        enumerable: !0,
        configurable: !0
      }
    }

    function Ae() {
      let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(ZJ, cJ) {
        const eJ = mZ.initialize(ZJ.constructor);
        mZ.setDeprecated(eJ, cJ), JJ && (eJ[AJ] ??= {}, eJ[AJ][cJ] = {
          get: function() {
            throw new Error(`${cJ} is deprecated.`)
          },
          set: function(JJ) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(ZJ, cJ, eJ[AJ][cJ]))
      }
    }
    let be = !1;

    function Ee(JJ, ZJ, cJ) {
      be || (be = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let eJ in ZJ) Ie(ZJ[eJ], cJ)(JJ.prototype, eJ);
      return JJ
    }

    function He(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ve;
      if (null == JJ || "object" !== typeof JJ) throw new Error(`schema(): first argument must be a fields object (got ${typeof JJ}).`);
      const eJ = {},
        sJ = {},
        nJ = {},
        WJ = {},
        PJ = (JJ, ZJ) => {
          if (ZJ.hasDefault)((JJ, ZJ) => {
            "function" === typeof ZJ ? WJ[JJ] = ZJ : ZJ && "function" === typeof ZJ.clone ? WJ[JJ] = () => ZJ.clone() : nJ[JJ] = ZJ
          })(JJ, ZJ.default);
          else if (!ZJ.optional) {
            const cJ = function(JJ) {
              if (JJ && "object" === typeof JJ) {
                if (void 0 !== JJ.array) return () => new ce;
                if (void 0 !== JJ.map) return () => new se;
                if (void 0 !== JJ.set) return () => new We;
                if (void 0 !== JJ.collection) return () => new ne;
                if (void 0 !== JJ.stream) return () => new Pe
              } else if ("function" === typeof JJ && ve.is(JJ) && (!JJ.prototype.initialize || 0 === JJ.prototype.initialize.length)) return () => new JJ
            }(ZJ.type);
            cJ && (WJ[JJ] = cJ)
          }
        },
        xJ = {},
        FJ = [],
        iJ = [],
        hJ = {},
        SJ = [],
        RJ = [],
        CJ = {},
        tJ = [];
      for (const wJ in JJ) {
        const cJ = JJ[wJ],
          nJ = `schema(${ZJ?`'${ZJ}'`:""}): field '${wJ}'`;
        if (Fe(cJ)) {
          const JJ = cJ.toDefinition();
          if (JJ.noSync) {
            if (void 0 !== JJ.view || JJ.unreliable || JJ.patchOnly || JJ.fullStateOnly || JJ.stream) throw new Error(`${nJ} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            PJ(wJ, JJ);
            continue
          }
          if (JJ.patchOnly && JJ.fullStateOnly) throw new Error(`${nJ} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const ZJ = NZ(JJ.type, nJ);
          if ("function" === typeof ZJ && !ve.is(ZJ)) throw new Error(`${nJ} is a synced ref to non-Schema class '${ZJ.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          eJ[wJ] = ZJ, void 0 !== JJ.view && (xJ[wJ] = JJ.view), JJ.unreliable && FJ.push(wJ), JJ.patchOnly && iJ.push(wJ), JJ.deprecated && (hJ[wJ] = JJ.deprecatedThrows), JJ.fullStateOnly && SJ.push(wJ), JJ.stream && RJ.push(wJ), void 0 !== JJ.streamPriority && (CJ[wJ] = JJ.streamPriority), JJ.optional && tJ.push(wJ), PJ(wJ, JJ)
        } else {
          if ("function" !== typeof cJ) throw new Error(`${nJ} must be a t.* builder, Schema subclass, or method (got ${typeof cJ}).`);
          ve.is(cJ) ? (eJ[wJ] = cJ, cJ.prototype.initialize && 0 !== cJ.prototype.initialize.length || (WJ[wJ] = () => new cJ)) : sJ[wJ] = cJ
        }
      }
      const gJ = JJ => {
          for (const ZJ in nJ) JJ[ZJ] = nJ[ZJ];
          for (const ZJ in WJ) JJ[ZJ] = WJ[ZJ]()
        },
        pJ = () => {
          const JJ = {};
          return gJ(JJ), JJ
        },
        qJ = "function" === typeof sJ.initialize,
        jJ = sJ.initialize ?? cJ._initialize,
        IJ = class extends cJ {
          constructor() {
            for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
            const sJ = ZJ[0];
            void 0 === sJ ? (super(), gJ(this)) : super(Object.assign(pJ(), qJ ? (JJ => {
              const ZJ = Object.keys(eJ),
                cJ = {};
              for (const eJ in JJ) ZJ.includes(eJ) || (cJ[eJ] = JJ[eJ]);
              return cJ
            })(sJ) : sJ)), jJ && new.target === IJ && jJ.apply(this, ZJ)
          }
        };
      ZJ && Object.defineProperty(IJ, "name", {
        value: ZJ
      }), mZ.setFields(IJ, eJ), IJ._getDefaultValues = pJ, IJ._initialize = jJ, Object.assign(IJ.prototype, sJ);
      for (const wJ in xJ) ge(xJ[wJ])(IJ.prototype, wJ);
      for (const wJ of FJ) pe(IJ.prototype, wJ);
      for (const wJ of iJ) qe(IJ.prototype, wJ);
      for (const wJ in hJ) Ae(hJ[wJ])(IJ.prototype, wJ);
      if (SJ.length > 0 || RJ.length > 0) {
        const JJ = IJ[Symbol.metadata];
        for (const ZJ of SJ) mZ.setFullStateOnly(JJ, ZJ);
        for (const ZJ of RJ) mZ.setStream(JJ, ZJ);
        for (const ZJ in CJ) mZ.setStreamPriority(JJ, ZJ, CJ[ZJ])
      }
      if (tJ.length > 0) {
        const JJ = IJ[Symbol.metadata];
        for (const ZJ of tJ) JJ[JJ[ZJ]].optional = !0
      }
      return IJ.extend = (JJ, ZJ) => He(JJ, ZJ, IJ), IJ
    }

    function ae(JJ) {
      const ZJ = JJ[tJ].root,
        cJ = {
          ops: {},
          refs: []
        };
      let eJ = ZJ.changes.next;
      for (; eJ;) {
        const JJ = eJ.changeTree;
        void 0 !== JJ ? (cJ.refs.push(`refId#${JJ.ref[PJ]}`), JJ.forEach(((JJ, ZJ) => {
          if (JJ < 0 || !ZJ) return;
          const eJ = sJ[ZJ];
          cJ.ops[eJ] || (cJ.ops[eJ] = 0), cJ.ops[eJ]++
        })), eJ = eJ.next) : eJ = eJ.next
      }
      return cJ
    }
    class ve {
      static[FJ] = kc;
      static[iJ] = fc;
      [PJ];
      [wJ];
      static initialize(JJ) {
        Object.defineProperty(JJ, tJ, {
          value: new zc(JJ),
          enumerable: !1,
          writable: !0
        }), JJ[wJ] = []
      }
      static initializeForDecoder() {
        const JJ = Object.create(this.prototype);
        return Vc(JJ), JJ[wJ] = [], JJ
      }
      static reset(JJ) {
        const ZJ = JJ?.[tJ];
        if (void 0 === ZJ || "function" !== typeof ZJ.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== ZJ.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${JJ.constructor.name}) with multiple parents.`);
        JJ[jJ]()
      } [jJ]() {
        const JJ = this.constructor[Symbol.metadata],
          ZJ = JJ?.[aJ] ?? [],
          cJ = this[wJ];
        for (let eJ = 0; eJ < ZJ.length; eJ++) {
          const JJ = cJ[ZJ[eJ]];
          JJ?.[jJ]?.()
        }
        this[tJ].recycle(), this[PJ] = void 0
      }
      static is(JJ) {
        const ZJ = JJ[Symbol.metadata];
        return "object" === typeof ZJ && null !== ZJ
      }
      static isSchema(JJ) {
        return "function" === typeof JJ?.assign
      }
      static[xJ](JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sJ.ADD;
        JJ.change(ZJ, cJ)
      }
      static[hJ](JJ, ZJ, cJ) {
        const eJ = JJ.constructor[Symbol.metadata],
          sJ = eJ[ZJ]?.tag;
        return void 0 === cJ ? void 0 === sJ : void 0 === sJ || (sJ === Ce ? cJ.isChangeTreeVisible(JJ[tJ]) : cJ.hasTagOnTree(JJ[tJ], sJ))
      }
      constructor(JJ) {
        ve.initialize(this), JJ && ve.assignProps(this, JJ)
      }
      assign(JJ) {
        return ve.assignProps(this, JJ), this
      }
      static assignProps(JJ, ZJ) {
        const cJ = JJ.constructor[Symbol.metadata];
        if (cJ && void 0 !== cJ[HJ])
          for (let sJ = 0; sJ <= cJ[HJ]; sJ++) {
            const eJ = cJ[sJ];
            if (!eJ) continue;
            const nJ = ZJ[eJ.name];
            void 0 !== nJ && (JJ[eJ.name] = nJ)
          }
        const eJ = Object.keys(ZJ);
        for (let sJ = 0; sJ < eJ.length; sJ++) {
          const nJ = eJ[sJ];
          cJ && void 0 !== cJ[nJ] || (JJ[nJ] = ZJ[nJ])
        }
      }
      restore(JJ) {
        const ZJ = this.constructor[Symbol.metadata];
        for (const cJ in ZJ) {
          const eJ = ZJ[cJ],
            sJ = eJ.name,
            nJ = eJ.type,
            WJ = JJ[sJ];
          if (void 0 !== WJ && null !== WJ)
            if ("string" === typeof nJ) this[sJ] = WJ;
            else if (ve.is(nJ)) {
            const JJ = new nJ;
            JJ.restore(WJ), this[sJ] = JJ
          } else if ("object" === typeof nJ) {
            const JJ = Object.keys(nJ)[0],
              ZJ = nJ[JJ];
            if ("map" === JJ) {
              const JJ = this[sJ];
              for (const cJ in WJ)
                if (ve.is(ZJ)) {
                  const eJ = new ZJ;
                  eJ.restore(WJ[cJ]), JJ.set(cJ, eJ)
                } else JJ.set(cJ, WJ[cJ])
            } else if ("array" === JJ) {
              const JJ = this[sJ];
              for (let cJ = 0; cJ < WJ.length; cJ++)
                if (ve.is(ZJ)) {
                  const eJ = new ZJ;
                  eJ.restore(WJ[cJ]), JJ.push(eJ)
                } else JJ.push(WJ[cJ])
            }
          }
        }
        return this
      }
      setDirty(JJ, ZJ) {
        const cJ = this.constructor[Symbol.metadata];
        this[tJ].change(cJ[cJ[JJ]].index, ZJ)
      }
      pauseTracking() {
        this[tJ].pause()
      }
      resumeTracking() {
        this[tJ].resume()
      }
      untracked(JJ) {
        return this[tJ].untracked(JJ)
      }
      get isTrackingPaused() {
        return this[tJ].paused
      }
      clone() {
        const JJ = Object.create(this.constructor.prototype);
        ve.initialize(JJ);
        const ZJ = this.constructor[Symbol.metadata];
        for (const cJ in ZJ) {
          const eJ = ZJ[cJ].name;
          "object" === typeof this[eJ] && "function" === typeof this[eJ]?.clone ? JJ[eJ] = this[eJ].clone() : JJ[eJ] = this[eJ]
        }
        return JJ
      }
      toJSON() {
        const JJ = {},
          ZJ = this.constructor[Symbol.metadata];
        for (const cJ in ZJ) {
          const eJ = ZJ[cJ],
            sJ = eJ.name;
          eJ.deprecated || null === this[sJ] || "undefined" === typeof this[sJ] || (JJ[sJ] = "function" === typeof this[sJ].toJSON ? this[sJ].toJSON() : this[sJ])
        }
        return JJ
      }
      discardAllChanges() {
        this[tJ].discardAll()
      } [SJ](JJ) {
        return this[this.constructor[Symbol.metadata][JJ].name]
      } [RJ](JJ) {
        this[this.constructor[Symbol.metadata][JJ].name] = void 0
      }
      static debugRefIds(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          eJ = arguments.length > 3 ? arguments[3] : void 0,
          sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const nJ = ZJ ? ` - ${JSON.stringify(JJ.toJSON())}` : "",
          WJ = JJ[tJ],
          xJ = JJ[PJ],
          FJ = eJ ? eJ.root.refCount[xJ] : WJ.refCount,
          iJ = FJ > 1 ? ` [\xd7${FJ}]` : "";
        let hJ = `${function(JJ){return new Array(JJ).fill(0).map(((ZJ,cJ)=>cJ===JJ-1?"\u2514\u2500 ":"   ")).join("")}(cJ)}${sJ}${JJ.constructor.name} (refId: ${xJ})${iJ}${nJ}\n`;
        return WJ.forEachChild(((sJ, nJ) => {
          let WJ = nJ;
          "number" === typeof nJ && JJ.$indexes && (WJ = JJ.$indexes.get(nJ) ?? nJ);
          const PJ = void 0 !== JJ.forEach && void 0 !== WJ ? `["${WJ}"]: ` : "";
          hJ += this.debugRefIds(sJ.ref, ZJ, cJ + 1, eJ, PJ)
        })), hJ
      }
      static debugRefIdEncodingOrder(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const cJ = [],
          eJ = JJ[tJ];
        if ("changes" === ZJ) {
          let JJ = eJ.root.changes?.next;
          for (; JJ;) JJ.changeTree && cJ.push(JJ.changeTree.ref[PJ]), JJ = JJ.next;
          return cJ
        }
        const sJ = "allFilteredChanges" === ZJ,
          nJ = new Set,
          WJ = JJ => {
            nJ.has(JJ) || (nJ.add(JJ), JJ.isFiltered === sJ && cJ.push(JJ.ref[PJ]), JJ.forEachChild(((JJ, ZJ) => WJ(JJ))))
          };
        return WJ(eJ), cJ
      }
      static debugRefIdsFromDecoder(JJ) {
        return this.debugRefIds(JJ.state, !1, 0, JJ)
      }
      static debugChanges(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const cJ = JJ[tJ],
          eJ = ZJ ? "allChanges" : "changes";
        let nJ = `${JJ.constructor.name} (${JJ[PJ]}) -> .${eJ}:\n`;
        return ZJ ? cJ.forEachLive((JJ => {
          nJ += `- [${JJ}]: ADD (${JSON.stringify(cJ.getValue(Number(JJ),!0))})\n`
        })) : cJ.forEach(((JJ, ZJ) => {
          JJ < 0 || !ZJ || (nJ += `- [${JJ}]: ${sJ[ZJ]} (${JSON.stringify(cJ.getValue(Number(JJ),!1))})\n`)
        })), nJ
      }
    }
    nJ(ve);
    const ze = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Qe {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const JJ = {};
        for (const ZJ in this.changeTrees) JJ[ZJ] = this.changeTrees[ZJ].refCount;
        return JJ
      }
      changes = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      unreliableChanges = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      pendingFilterRefresh = [];
      enqueueFilterRefresh(JJ) {
        this.types.hasFilters && (JJ.flags & ac || (JJ.flags |= ac, this.pendingFilterRefresh.push(JJ)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(JJ) {
        this._freeViewIds.push(JJ)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(JJ) {
        this.activeViews.set(JJ.id, new WeakRef(JJ))
      }
      unregisterView(JJ) {
        this.activeViews.delete(JJ.id);
        const ZJ = JJ.id;
        for (const cJ of this.streamTrees) cJ._dropView(ZJ)
      }
      forEachActiveView(JJ) {
        for (const [ZJ, cJ] of this.activeViews) {
          const eJ = cJ.deref();
          if (void 0 !== eJ) JJ(eJ);
          else {
            this.activeViews.delete(ZJ);
            for (const JJ of this.streamTrees) JJ._dropView(ZJ)
          }
        }
      }
      registerStream(JJ) {
        this.streamTrees.add(JJ)
      }
      unregisterStream(JJ) {
        this.streamTrees.delete(JJ)
      }
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = JJ, this.nextUniqueId = ZJ
      }
      add(JJ) {
        const ZJ = JJ.ref;
        void 0 === ZJ[PJ] && (ze.value = this.nextUniqueId++, Object.defineProperty(ZJ, PJ, ze));
        const cJ = ZJ[PJ],
          eJ = void 0 === this.changeTrees[cJ];
        eJ && (this.changeTrees[cJ] = JJ), JJ.needsRestage && (JJ.needsRestage = !1, JJ.forEachLiveWithCtx(JJ, cc));
        const sJ = eJ ? 0 : JJ.refCount;
        return JJ.refCount = sJ + 1, sJ > 0 && this.enqueueFilterRefresh(JJ), eJ
      }
      remove(JJ) {
        const ZJ = JJ.refCount - 1;
        if (ZJ <= 0) {
          if (JJ.root = void 0, delete this.changeTrees[JJ.ref[PJ]], JJ.isStreamCollection) {
            const ZJ = JJ.ref;
            ZJ._unregister?.(), this.unregisterStream(ZJ)
          }
          this.removeFromQueue(JJ), this.removeFromUnreliableQueue(JJ), JJ.refCount = 0, JJ.needsRestage = !0, JJ.forEachChild(((ZJ, cJ) => {
            ZJ.removeParent(JJ.ref) && (void 0 === ZJ.parentRef || ZJ.refCount > 0 ? this.remove(ZJ) : this.moveNextToParent(ZJ))
          }))
        } else JJ.refCount = ZJ, this.enqueueFilterRefresh(JJ), this.recursivelyMoveNextToParent(JJ);
        return ZJ
      }
      recursivelyMoveNextToParent(JJ) {
        this.moveNextToParent(JJ), JJ.forEachChild(((JJ, ZJ) => this.recursivelyMoveNextToParent(JJ)))
      }
      moveNextToParent(JJ) {
        JJ.changesNode && this._moveNextToParentInList(this.changes, JJ, JJ.changesNode, "changesNode"), JJ.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, JJ, JJ.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(JJ, ZJ, cJ, eJ) {
        const sJ = ZJ.parent;
        if (!sJ || !sJ[tJ]) return;
        const nJ = sJ[tJ][eJ];
        nJ && nJ !== cJ && (cJ.position > nJ.position || (cJ.prev ? cJ.prev.next = cJ.next : JJ.next = cJ.next, cJ.next ? cJ.next.prev = cJ.prev : JJ.tail = cJ.prev, cJ.prev = JJ.tail, cJ.next = void 0, JJ.tail.next = cJ, JJ.tail = cJ, cJ.position = JJ.nextPosition++))
      }
      enqueueChangeTree(JJ) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ.changesNode) || (JJ.changesNode = this._appendToList(this.changes, JJ))
      }
      enqueueUnreliable(JJ) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ.unreliableChangesNode) || (JJ.unreliableChangesNode = this._appendToList(this.unreliableChanges, JJ))
      }
      _appendToList(JJ, ZJ) {
        const cJ = this._nodePool;
        let eJ;
        return cJ.length > 0 ? (eJ = cJ.pop(), eJ.changeTree = ZJ, eJ.next = void 0, eJ.prev = void 0) : eJ = {
          changeTree: ZJ,
          next: void 0,
          prev: void 0,
          position: 0
        }, JJ.next ? (eJ.prev = JJ.tail, JJ.tail.next = eJ, JJ.tail = eJ) : (JJ.nextPosition = 0, JJ.next = eJ, JJ.tail = eJ), eJ.position = JJ.nextPosition++, eJ
      }
      releaseNode(JJ) {
        JJ.changeTree = void 0, JJ.prev = void 0, JJ.next = void 0, this._nodePool.push(JJ)
      }
      removeFromQueue(JJ) {
        return this._removeNode(this.changes, JJ, JJ.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(JJ) {
        return this._removeNode(this.unreliableChanges, JJ, JJ.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(JJ, ZJ, cJ, eJ) {
        return !(!cJ || cJ.changeTree !== ZJ) && (cJ.prev ? cJ.prev.next = cJ.next : JJ.next = cJ.next, cJ.next ? cJ.next.prev = cJ.prev : JJ.tail = cJ.prev, ZJ[eJ] = void 0, this.releaseNode(cJ), !0)
      }
    }

    function Ve(JJ, ZJ) {
      if (-1 === ZJ || ZJ >= JJ.length) return !1;
      const cJ = JJ.length - 1;
      for (let eJ = ZJ; eJ < cJ; eJ++) JJ[eJ] = JJ[eJ + 1];
      return JJ.length = cJ, !0
    }

    function Ge(JJ, ZJ, cJ) {
      const eJ = ~cJ,
        sJ = JJ.changeTrees;
      for (const nJ in sJ) {
        const JJ = sJ[nJ],
          cJ = JJ.visibleViews;
        void 0 !== cJ && ZJ < cJ.length && (cJ[ZJ] &= eJ);
        const WJ = JJ.subscribedViews;
        void 0 !== WJ && ZJ < WJ.length && (WJ[ZJ] &= eJ);
        const PJ = JJ.tagViews;
        void 0 !== PJ && PJ.forEach((JJ => {
          ZJ < JJ.length && (JJ[ZJ] &= eJ)
        }))
      }
    }
    const ke = new FinalizationRegistry((JJ => {
      let {
        root: ZJ,
        id: cJ,
        slot: eJ,
        bit: sJ
      } = JJ;
      Ge(ZJ, eJ, sJ), ZJ.activeViews.delete(cJ);
      for (const nJ of ZJ.streamTrees) nJ._dropView(cJ);
      ZJ.releaseViewId(cJ)
    }));

    function de(JJ) {
      if (void 0 === JJ) return "undefined";
      if (null === JJ) return "null";
      const ZJ = typeof JJ;
      return "string" === ZJ ? JSON.stringify(JJ.length > 30 ? `${JJ.slice(0,30)}\u2026` : JJ) : "object" !== ZJ && "function" !== ZJ ? `${ZJ} ${String(JJ)}` : Array.isArray(JJ) ? `Array(${JJ.length})` : JJ.constructor?.name ?? "Object"
    }
    class Me {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = JJ, JJ && (this.items = [])
      }
      _bindRoot(JJ) {
        void 0 === this._root && (this._root = JJ, this.id = JJ.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), JJ.registerView(this), ke.register(this, {
          root: JJ,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), Ge(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), ke.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(JJ) {
        const ZJ = JJ.visibleViews,
          cJ = this._slot;
        return void 0 !== ZJ && cJ < ZJ.length && 0 !== (ZJ[cJ] & this._bit)
      }
      markVisible(JJ) {
        const ZJ = this._slot;
        let cJ = JJ.visibleViews;
        for (void 0 === cJ && (cJ = JJ.visibleViews = []); cJ.length <= ZJ;) cJ.push(0);
        cJ[ZJ] |= this._bit
      }
      unmarkVisible(JJ) {
        const ZJ = JJ.visibleViews;
        if (void 0 === ZJ) return;
        const cJ = this._slot;
        cJ < ZJ.length && (ZJ[cJ] &= ~this._bit)
      }
      isSubscribed(JJ) {
        const ZJ = JJ.subscribedViews,
          cJ = this._slot;
        return void 0 !== ZJ && cJ < ZJ.length && 0 !== (ZJ[cJ] & this._bit)
      }
      _setSubscribed(JJ) {
        const ZJ = this._slot;
        let cJ = JJ.subscribedViews;
        for (void 0 === cJ && (cJ = JJ.subscribedViews = []); cJ.length <= ZJ;) cJ.push(0);
        cJ[ZJ] |= this._bit
      }
      _clearSubscribed(JJ) {
        const ZJ = JJ.subscribedViews;
        if (void 0 === ZJ) return;
        const cJ = this._slot;
        cJ < ZJ.length && (ZJ[cJ] &= ~this._bit)
      }
      hasTagOnTree(JJ, ZJ) {
        const cJ = JJ.tagViews;
        if (void 0 === cJ) return !1;
        const eJ = this._slot,
          sJ = this._bit;
        for (let nJ = ZJ; 0 !== nJ; nJ &= nJ - 1) {
          const JJ = cJ.get(nJ & -nJ);
          if (void 0 !== JJ && eJ < JJ.length && 0 !== (JJ[eJ] & sJ)) return !0
        }
        return !1
      }
      addTag(JJ, ZJ) {
        if (ZJ === Ce) return;
        let cJ = JJ.tagViews;
        void 0 === cJ && (cJ = JJ.tagViews = new Map);
        const eJ = this._slot,
          sJ = this._bit;
        for (let nJ = ZJ; nJ > 0; nJ &= nJ - 1) {
          const JJ = nJ & -nJ;
          let ZJ = cJ.get(JJ);
          for (void 0 === ZJ && (ZJ = [], cJ.set(JJ, ZJ)); ZJ.length <= eJ;) ZJ.push(0);
          ZJ[eJ] |= sJ
        }
      }
      removeTag(JJ, ZJ) {
        if (ZJ === Ce) return;
        const cJ = JJ.tagViews;
        if (void 0 === cJ) return;
        const eJ = this._slot,
          sJ = ~this._bit;
        for (let nJ = ZJ; nJ > 0; nJ &= nJ - 1) {
          const JJ = cJ.get(nJ & -nJ);
          void 0 !== JJ && eJ < JJ.length && (JJ[eJ] &= sJ)
        }
      }
      removeAllTagsOnTree(JJ) {
        const ZJ = JJ.tagViews;
        if (void 0 === ZJ) return;
        const cJ = this._slot,
          eJ = ~this._bit;
        ZJ.forEach((JJ => {
          cJ < JJ.length && (JJ[cJ] &= eJ)
        }))
      }
      add(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ce,
          cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(JJ, ZJ, cJ, !1)
      }
      _addImmediate(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ce;
        this._add(JJ, ZJ, !0, !0)
      }
      _add(JJ, ZJ, cJ, eJ) {
        const nJ = JJ?.[tJ];
        if (!nJ) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${de(JJ)}`), !1;
        const WJ = nJ.parent;
        if (!WJ && 0 !== JJ[PJ]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${nJ.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== nJ.root && this._bindRoot(nJ.root);
        const xJ = WJ?.[tJ];
        if (!eJ && xJ?.isStreamCollection) return VZ(WJ, this.id, nJ.parentIndex), !0;
        const FJ = JJ.constructor[Symbol.metadata],
          iJ = this.isVisible(nJ);
        if (!this.iterable || !cJ || iJ && -1 !== this.items.indexOf(JJ) || this.items.push(JJ), this.markVisible(nJ), cJ && WJ && this.addParentOf(nJ, ZJ), !eJ && nJ.isStreamCollection) return !0;
        if (ZJ === Ce && nJ.isNew) return this._markSubtreeVisible(nJ, ZJ), !1;
        let hJ = this.changes.get(JJ[PJ]);
        void 0 === hJ && (hJ = new Map, this.changes.set(JJ[PJ], hJ));
        let SJ = !1;
        const RJ = nJ.encDescriptor.tags;
        if (nJ.forEachChild(((JJ, cJ) => {
            const eJ = RJ[cJ];
            if (void 0 !== eJ) {
              if (!(eJ === Ce || ZJ !== Ce && 0 !== (eJ & ZJ))) return
            }
            this.add(JJ.ref, ZJ, !1) && (SJ = !0)
          })), ZJ !== Ce) {
          this.addTag(nJ, ZJ);
          const JJ = FJ?.[zJ];
          if (void 0 !== JJ)
            for (let cJ = ZJ; cJ > 0; cJ &= cJ - 1) JJ[cJ & -cJ]?.forEach((JJ => {
              nJ.getChange(JJ) !== sJ.DELETE && hJ.set(JJ, sJ.ADD)
            }))
        }
        if ((ZJ === Ce || !iJ) && (!nJ.isNew || SJ))
          if (nJ.isArray && "string" !== typeof nJ.refTarget[gJ]) nJ.refTarget.items.length > 0 && (hJ.set(-1, sJ.ADD), SJ = !0);
          else {
            const JJ = nJ.encDescriptor.tags;
            nJ.forEachLive((cJ => {
              const eJ = JJ[cJ];
              (void 0 === eJ || eJ === Ce || ZJ !== Ce && 0 !== (eJ & ZJ)) && (hJ.set(cJ, sJ.ADD), SJ = !0)
            }))
          } return SJ
      }
      _markSubtreeVisible(JJ, ZJ) {
        const cJ = JJ.encDescriptor.tags;
        JJ.forEachChild(((JJ, eJ) => {
          const sJ = cJ[eJ];
          if (void 0 !== sJ) {
            if (!(sJ === Ce || ZJ !== Ce && 0 !== (sJ & ZJ))) return
          }
          JJ.isNew ? (this.markVisible(JJ), this._markSubtreeVisible(JJ, ZJ)) : this._add(JJ.ref, ZJ, !1, !1)
        }))
      }
      addParentOf(JJ, ZJ) {
        const cJ = JJ.parent[tJ],
          eJ = JJ.parentIndex;
        this.isVisible(cJ) || this.markVisible(cJ);
        const nJ = cJ.parent?.[tJ];
        if (nJ && this.addParentOf(cJ, ZJ), cJ.hasFilteredFields && cJ.getChange(eJ) !== sJ.DELETE) {
          let nJ = this.changes.get(cJ.ref[PJ]);
          void 0 === nJ && (nJ = new Map, this.changes.set(cJ.ref[PJ], nJ));
          const WJ = cJ.encDescriptor.tags[eJ];
          void 0 !== WJ && WJ !== Ce && 0 !== (WJ & ZJ) && this.addTag(cJ, ZJ), nJ.set(cJ.isArray ? JJ : eJ, sJ.ADD)
        }
      }
      _touchAncestorsOf(JJ) {
        let ZJ = JJ.parent?.[tJ];
        if (void 0 === ZJ) return;
        const cJ = [];
        for (; void 0 !== ZJ;) {
          if (ZJ.hasFilteredFields) {
            const JJ = ZJ.ref[PJ];
            if (this.changes.has(JJ)) break;
            cJ.push(ZJ)
          }
          ZJ = ZJ.parent?.[tJ]
        }
        for (let eJ = cJ.length - 1; eJ >= 0; eJ--) this.changes.set(cJ[eJ].ref[PJ], new Map)
      }
      remove(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ce,
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const eJ = JJ?.[tJ];
        if (!eJ) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${de(JJ)}`), this;
        const nJ = eJ.parent?.[tJ];
        if (nJ?.isStreamCollection) return this.unmarkVisible(eJ), this.iterable && !cJ && Ve(this.items, this.items.indexOf(JJ)),
          function(JJ, ZJ, cJ, eJ, nJ) {
            const WJ = JJ._stream;
            if (void 0 === WJ) return !1;
            const PJ = WJ.pendingByView.get(ZJ);
            if (PJ?.has(eJ)) return PJ.delete(eJ), !1;
            const xJ = WJ.sentByView.get(ZJ);
            if (xJ?.has(eJ)) {
              xJ.delete(eJ);
              let JJ = nJ.get(cJ);
              return void 0 === JJ && (JJ = new Map, nJ.set(cJ, JJ)), JJ.set(eJ, sJ.DELETE), !0
            }
          }(eJ.parent, this.id, eJ.parent[PJ], eJ.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(eJ), this;
        if (eJ.isStreamCollection) {
          this.unmarkVisible(eJ), this.iterable && !cJ && Ve(this.items, this.items.indexOf(JJ));
          const ZJ = eJ.ref,
            nJ = ZJ._stream;
          if (void 0 !== nJ) {
            nJ.pendingByView.get(this.id)?.clear();
            const JJ = nJ.sentByView.get(this.id);
            if (void 0 !== JJ && JJ.size > 0) {
              const cJ = ZJ[PJ];
              let eJ = this.changes.get(cJ);
              void 0 === eJ && (eJ = new Map, this.changes.set(cJ, eJ));
              for (const ZJ of JJ) eJ.set(ZJ, sJ.DELETE);
              JJ.clear()
            }
          }
          return this
        }
        this.unmarkVisible(eJ), this.iterable && !cJ && Ve(this.items, this.items.indexOf(JJ));
        const WJ = eJ.ref,
          xJ = WJ.constructor[Symbol.metadata],
          FJ = WJ[PJ];
        this._touchAncestorsOf(eJ);
        let iJ = this.changes.get(FJ);
        if (void 0 === iJ && (iJ = new Map, this.changes.set(FJ, iJ)), ZJ === Ce) {
          const JJ = eJ.parent;
          if (JJ && !mZ.isValidInstance(JJ) && eJ.isFiltered) {
            const ZJ = nJ.isArray ? eJ : eJ.parentIndex,
              cJ = JJ[PJ];
            let WJ = this.changes.get(cJ);
            void 0 === WJ ? (WJ = new Map, this.changes.set(cJ, WJ)) : WJ.get(ZJ) === sJ.ADD && this._dropPendingEntries(eJ), WJ.set(ZJ, sJ.DELETE), this._recursiveDeleteVisibleChangeTree(eJ)
          } else xJ?.[vJ]?.forEach((JJ => this._removeViewField(eJ, iJ, JJ)))
        } else {
          const JJ = xJ?.[zJ];
          if (void 0 !== JJ)
            for (let cJ = ZJ; cJ > 0; cJ &= cJ - 1) JJ[cJ & -cJ]?.forEach((JJ => this._removeViewField(eJ, iJ, JJ)))
        }
        return void 0 === ZJ ? this.removeAllTagsOnTree(eJ) : this.removeTag(eJ, ZJ), this
      }
      has(JJ) {
        return this.isVisible(JJ[tJ])
      }
      hasTag(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ce;
        return this.hasTagOnTree(JJ[tJ], ZJ)
      }
      subscribe(JJ, ZJ) {
        const cJ = JJ?.[tJ];
        if (!cJ) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${de(JJ)}`), this;
        if (void 0 === this._root && void 0 !== cJ.root && this._bindRoot(cJ.root), void 0 !== ZJ)
          if (cJ.isStreamCollection) {
            const cJ = HZ(JJ);
            null === ZJ ? cJ.priorityByView?.delete(this.id) : (cJ.priorityByView ??= new Map).set(this.id, ZJ)
          } else {
            const ZJ = JJ?.constructor?.name ?? "collection",
              eJ = cJ.parent;
            if (void 0 === eJ) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${ZJ} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const JJ = eJ?.constructor?.[Symbol.metadata]?.[cJ.parentIndex]?.name,
                sJ = JJ ? `${eJ.constructor.name}#${JJ}` : ZJ;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${sJ} is a ${ZJ}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(cJ)) return this;
        const eJ = void 0 !== cJ.parent && !this.isVisible(cJ);
        if (eJ ? (this.addParentOf(cJ, Ce), this._add(JJ, Ce, !1, !1)) : this.markVisible(cJ), this._setSubscribed(cJ), cJ.isStreamCollection) {
          const ZJ = JJ;
          cJ.forEachChild(((JJ, cJ) => {
            VZ(ZJ, this.id, cJ)
          }))
        } else eJ || cJ.forEachChild((JJ => {
          this.markVisible(JJ)
        }));
        return this
      }
      unsubscribe(JJ) {
        const ZJ = JJ?.[tJ];
        if (!ZJ) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${de(JJ)}`), this;
        if (!this.isSubscribed(ZJ)) return this;
        this._clearSubscribed(ZJ);
        const cJ = ZJ.ref[PJ];
        if (ZJ.isStreamCollection) {
          const ZJ = JJ._stream;
          if (void 0 !== ZJ) {
            ZJ.pendingByView.get(this.id)?.clear();
            const JJ = ZJ.sentByView.get(this.id);
            if (void 0 !== JJ && JJ.size > 0) {
              let ZJ = this.changes.get(cJ);
              void 0 === ZJ && (ZJ = new Map, this.changes.set(cJ, ZJ));
              for (const cJ of JJ) ZJ.set(cJ, sJ.DELETE);
              JJ.clear()
            }
          }
        } else {
          const JJ = ZJ.isArray;
          let eJ = this.changes.get(cJ);
          ZJ.forEachChild(((ZJ, nJ) => {
            void 0 === eJ && (eJ = new Map, this.changes.set(cJ, eJ)), eJ.set(JJ ? ZJ : nJ, sJ.DELETE), this.unmarkVisible(ZJ)
          }))
        }
        return this.unmarkVisible(ZJ), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let JJ = 0, ZJ = this.items.length; JJ < ZJ; JJ++) this.remove(this.items[JJ], Ce, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(JJ) {
        let ZJ = this.isVisible(JJ);
        if (!ZJ && JJ.isVisibilitySharedWithParent)
          if (this.isVisible(JJ.parent[tJ])) this.markVisible(JJ), ZJ = !0;
          else
            for (let cJ = JJ.extraParents; void 0 !== cJ; cJ = cJ.next) {
              const eJ = cJ.ref[tJ];
              if (eJ.isFiltered && this.isVisible(eJ)) {
                this.markVisible(JJ), ZJ = !0;
                break
              }
            }
        return ZJ
      }
      _recursiveDeleteVisibleChangeTree(JJ) {
        JJ.forEachChild((JJ => {
          this.unmarkVisible(JJ), this._recursiveDeleteVisibleChangeTree(JJ)
        }))
      }
      _dropPendingEntries(JJ) {
        this.changes.delete(JJ.ref[PJ]), JJ.forEachChild((JJ => this._dropPendingEntries(JJ)))
      }
      _removeViewField(JJ, ZJ, cJ) {
        const eJ = ZJ.get(cJ) === sJ.ADD;
        ZJ.set(cJ, sJ.DELETE);
        const nJ = JJ.ref[JJ.encDescriptor.names[cJ]],
          WJ = nJ?.[tJ];
        WJ && (this.unmarkVisible(WJ), this._recursiveDeleteVisibleChangeTree(WJ), eJ && this._dropPendingEntries(WJ))
      }
    }

    function Ye(JJ) {
      JJ.structSwitchEmitted || (JJ.shouldEmitSwitch && (JJ.buffer[JJ.it.offset++] = 255, ZZ.number(JJ.buffer, JJ.ref[PJ], JJ.it)), JJ.structSwitchEmitted = !0)
    }

    function ue(JJ, ZJ) {
      le(JJ, ZJ, sJ.ADD)
    }

    function Oe(JJ, ZJ) {
      if (ZJ._fullSyncGen === JJ.gen) return;
      ZJ._fullSyncGen = JJ.gen;
      if (!JJ.hasView || JJ.view.isChangeTreeVisible(ZJ)) {
        const cJ = ZJ.encDescriptor;
        JJ.changeTree = ZJ, JJ.ref = ZJ.ref, JJ.encoder = cJ.encoder, JJ.filter = cJ.filter, JJ.metadata = cJ.metadata, JJ.treeIsFiltered = ZJ.isFiltered, JJ.isSchema = cJ.isSchema, JJ.filterBitmask = cJ.filterBitmask, JJ.tags = cJ.tags, JJ.structSwitchEmitted = !1, JJ.shouldEmitSwitch = JJ.hasView || JJ.it.offset > JJ.initialOffset || ZJ !== JJ.rootChangeTree, ZJ.isArray && ZJ.collDirty.size > 0 && (ZJ.flags |= 512), sc(ZJ, JJ, ue)
      }
      pc(ZJ, JJ, Ke)
    }

    function Ke(JJ, ZJ, cJ) {
      Oe(JJ, ZJ)
    }

    function le(JJ, ZJ, cJ) {
      if (ZJ < 0) {
        if (JJ.treeIsFiltered !== JJ.emitFiltered) return;
        return Ye(JJ), void(JJ.buffer[JJ.it.offset++] = 255 & Math.abs(ZJ))
      }
      if ((JJ.isSchema ? JJ.treeIsFiltered || (ZJ < 32 ? 0 !== (JJ.filterBitmask & 1 << ZJ) : void 0 !== JJ.tags[ZJ]) : JJ.treeIsFiltered) !== JJ.emitFiltered) return;
      const eJ = JJ.isEncodeAll ? sJ.ADD : cJ;
      void 0 !== eJ && (void 0 === JJ.filter || JJ.filter(JJ.ref, ZJ, JJ.view)) && (Ye(JJ), JJ.encoder(JJ.self, JJ.buffer, JJ.changeTree, ZJ, eJ, JJ.it, JJ.isEncodeAll, JJ.hasView, JJ.metadata))
    }

    function Ne(JJ, ZJ) {
      const cJ = new Uint8Array(JJ.length + ZJ.length);
      return cJ.set(JJ, 0), cJ.set(ZJ, JJ.length), cJ
    }
    class ye {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(ye.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(JJ, ZJ) {
        this.context = KZ.cache(JJ.constructor), this.root = ZJ ?? new Qe(this.context), this.setState(JJ)
      }
      setState(JJ) {
        this.state = JJ, this.state[tJ].setRoot(this.root)
      }
      _encodeCtx = {
        self: void 0,
        buffer: void 0,
        it: void 0,
        changeTree: void 0,
        ref: void 0,
        encoder: void 0,
        filter: void 0,
        metadata: void 0,
        view: void 0,
        isEncodeAll: !1,
        hasView: !1,
        treeIsFiltered: !1,
        isSchema: !1,
        emitFiltered: !1,
        filterBitmask: 0,
        tags: void 0,
        structSwitchEmitted: !1,
        isRootTree: !1,
        shouldEmitSwitch: !1,
        gen: 0,
        initialOffset: 0,
        rootChangeTree: void 0
      };
      _fullSyncGen = 0;
      encode() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          ZJ = arguments.length > 1 ? arguments[1] : void 0,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JJ.offset;
        return this._encodeChannel(JJ, ZJ, cJ, eJ, !1)
      }
      encodeUnreliable() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          ZJ = arguments.length > 1 ? arguments[1] : void 0,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JJ.offset;
        return this._encodeChannel(JJ, ZJ, cJ, eJ, !0)
      }
      _encodeChannel(JJ, ZJ, cJ, eJ, sJ) {
        this.root.pendingFilterRefresh.length > 0 && Wc(this.root);
        const nJ = void 0 !== ZJ,
          WJ = this.state[tJ],
          PJ = this._encodeCtx;
        PJ.self = this, PJ.buffer = cJ, PJ.it = JJ, PJ.view = ZJ, PJ.isEncodeAll = !1, PJ.hasView = nJ, PJ.emitFiltered = nJ;
        let xJ = sJ ? this.root.unreliableChanges : this.root.changes;
        for (; xJ = xJ.next;) {
          const cJ = xJ.changeTree;
          if (nJ && !ZJ.isChangeTreeVisible(cJ)) continue;
          const FJ = sJ ? cJ.unreliableRecorder : cJ;
          if (!FJ || !FJ.has()) continue;
          const iJ = cJ.encDescriptor;
          PJ.changeTree = cJ, PJ.ref = cJ.ref, PJ.encoder = iJ.encoder, PJ.filter = iJ.filter, PJ.metadata = iJ.metadata, PJ.treeIsFiltered = cJ.isFiltered, PJ.isSchema = iJ.isSchema, PJ.filterBitmask = iJ.filterBitmask, PJ.tags = iJ.tags, PJ.structSwitchEmitted = !1, PJ.isRootTree = cJ === WJ, PJ.shouldEmitSwitch = nJ || JJ.offset > eJ || !PJ.isRootTree, FJ.forEachWithCtx(PJ, le)
        }
        return sJ || nJ || !this._isStreamBroadcastMode || this._emitStreamBroadcast(cJ, JJ), JJ.offset > cJ.byteLength ? (cJ = this._resizeBuffer(cJ, JJ.offset), JJ.offset = eJ, this._encodeChannel(JJ, ZJ, cJ, eJ, sJ)) : cJ.subarray(0, JJ.offset)
      }
      encodeFullSync(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : JJ.offset;
        this.root.pendingFilterRefresh.length > 0 && Wc(this.root);
        const nJ = void 0 !== eJ,
          WJ = this.state[tJ],
          PJ = this._encodeCtx;
        return PJ.self = this, PJ.buffer = ZJ, PJ.it = JJ, PJ.view = eJ, PJ.isEncodeAll = !0, PJ.hasView = nJ, PJ.emitFiltered = cJ, PJ.gen = ++this._fullSyncGen, PJ.initialOffset = sJ, PJ.rootChangeTree = WJ, Oe(PJ, WJ), JJ.offset > ZJ.byteLength ? (ZJ = this._resizeBuffer(ZJ, JJ.offset), JJ.offset = sJ, this.encodeFullSync(JJ, ZJ, cJ, eJ, sJ)) : ZJ.subarray(0, JJ.offset)
      }
      _resizeBuffer(JJ, ZJ) {
        const cJ = Math.ceil(ZJ / ye.BUFFER_SIZE) * ye.BUFFER_SIZE,
          eJ = new Uint8Array(cJ);
        return eJ.set(JJ), JJ === this.sharedBuffer && (this.sharedBuffer = eJ), eJ
      }
      encodeAll() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(JJ, ZJ, !1)
      }
      encodeAllView(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const sJ = cJ.offset;
        return eJ = this.encodeFullSync(cJ, eJ, !0, JJ, sJ), Ne(eJ.subarray(0, ZJ), eJ.subarray(sJ, cJ.offset))
      }
      ensureCapacity(JJ, ZJ) {
        if (ZJ + ye.BUFFER_SIZE <= JJ.byteLength) return JJ;
        const cJ = Math.ceil((ZJ + ye.BUFFER_SIZE) / ye.BUFFER_SIZE) * ye.BUFFER_SIZE,
          eJ = new Uint8Array(cJ);
        return eJ.set(JJ.subarray(0, ZJ)), JJ === this.sharedBuffer && (this.sharedBuffer = eJ), eJ
      }
      encodeView(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          nJ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const WJ = cJ.offset;
        this._emitStreamPriority(JJ);
        for (const xJ of JJ.changes.keys()) {
          const ZJ = JJ.changes.get(xJ),
            nJ = this.root.changeTrees[xJ];
          if (void 0 === nJ) {
            JJ.changes.delete(xJ);
            continue
          }
          if (0 === ZJ.size) continue;
          const WJ = nJ.encDescriptor,
            FJ = WJ.encoder,
            iJ = WJ.metadata,
            hJ = nJ.ref,
            RJ = nJ.refTarget;
          eJ = this.ensureCapacity(eJ, cJ.offset), eJ[cJ.offset++] = 255, ZZ.number(eJ, hJ[PJ], cJ);
          for (const [xJ, CJ] of ZJ) {
            let ZJ;
            if (-1 === xJ) {
              const JJ = RJ.tmpItems,
                ZJ = RJ.deletedIndexes;
              for (let WJ = 0; WJ < JJ.length; WJ++) void 0 !== JJ[WJ] && !0 !== ZJ[WJ] && FJ(this, eJ, nJ, WJ, sJ.ADD, cJ, !1, !0, iJ);
              continue
            }
            if ("number" === typeof xJ) ZJ = xJ;
            else {
              const cJ = xJ.indexInParent(hJ);
              if (void 0 === cJ) continue;
              if (ZJ = cJ, CJ === sJ.ADD && nJ.getChange(ZJ) === sJ.DELETE) {
                JJ.changes.delete(xJ.ref[PJ]);
                continue
              }
            }
            FJ(this, eJ, nJ, ZJ, void 0 !== RJ[SJ](ZJ) && CJ || sJ.DELETE, cJ, !1, !0, iJ)
          }
        }
        return JJ.changes.clear(), eJ = this.encode(cJ, JJ, eJ), nJ ? Ne(eJ.subarray(0, ZJ), eJ.subarray(WJ, cJ.offset)) : eJ.subarray(WJ, cJ.offset)
      }
      encodeUnreliableView(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const sJ = cJ.offset;
        return eJ = this.encodeUnreliable(cJ, JJ, eJ, sJ), Ne(eJ.subarray(0, ZJ), eJ.subarray(sJ, cJ.offset))
      }
      _emitStreamBroadcast(JJ, ZJ) {
        const cJ = this.root.streamTrees;
        for (const eJ of cJ) {
          const cJ = eJ,
            nJ = cJ[tJ],
            WJ = cJ[PJ];
          if (void 0 === WJ) continue;
          const xJ = cJ._stream,
            FJ = xJ.broadcastDeletes,
            iJ = xJ.broadcastPending,
            hJ = xJ.sentBroadcast,
            RJ = FJ.size > 0,
            CJ = iJ.size > 0,
            gJ = nJ.encDescriptor,
            pJ = gJ.encoder,
            qJ = gJ.metadata;
          if (RJ || CJ) {
            if (JJ[ZJ.offset++] = 255, ZZ.number(JJ, WJ, ZJ), RJ) {
              for (const cJ of FJ) pJ(this, JJ, nJ, cJ, sJ.DELETE, ZJ, !1, !1, qJ);
              FJ.clear()
            }
            const eJ = xJ.maxPerTick,
              CJ = [];
            let gJ = 0;
            const jJ = [];
            for (const WJ of iJ) {
              if (gJ >= eJ) break;
              const PJ = cJ[SJ](WJ);
              void 0 !== PJ ? (pJ(this, JJ, nJ, WJ, sJ.ADD, ZJ, !1, !1, qJ), hJ.add(WJ), CJ.push(PJ), jJ.push(WJ), gJ++) : jJ.push(WJ)
            }
            for (const JJ of jJ) iJ.delete(JJ);
            for (const cJ of CJ) {
              const eJ = cJ[tJ];
              if (void 0 === eJ) continue;
              const nJ = cJ[PJ];
              if (void 0 === nJ) continue;
              JJ[ZJ.offset++] = 255, ZZ.number(JJ, nJ, ZJ);
              const WJ = eJ.encDescriptor,
                xJ = WJ.encoder,
                FJ = WJ.metadata;
              eJ.forEachLive((cJ => {
                mZ.hasUnreliableAtIndex(FJ, cJ) || xJ(this, JJ, eJ, cJ, sJ.ADD, ZJ, !1, !1, FJ)
              }))
            }
          }
          for (const eJ of hJ) {
            const sJ = cJ[SJ](eJ);
            if (void 0 === sJ) continue;
            const nJ = sJ[tJ];
            if (void 0 === nJ || !nJ.has()) continue;
            const WJ = sJ[PJ];
            if (void 0 === WJ) continue;
            JJ[ZJ.offset++] = 255, ZZ.number(JJ, WJ, ZJ);
            const xJ = nJ.encDescriptor,
              FJ = xJ.encoder,
              iJ = xJ.metadata;
            nJ.forEach(((cJ, eJ) => {
              cJ < 0 || mZ.hasUnreliableAtIndex(iJ, cJ) || FJ(this, JJ, nJ, cJ, eJ, ZJ, !1, !1, iJ)
            }))
          }
        }
      }
      _emitStreamPriority(JJ) {
        const ZJ = this.root.streamTrees;
        if (0 === ZJ.size) return;
        const cJ = JJ.id;
        for (const eJ of ZJ) {
          const ZJ = eJ,
            nJ = ZJ._stream,
            WJ = nJ.pendingByView.get(cJ);
          if (void 0 === WJ || 0 === WJ.size) continue;
          const xJ = nJ.priorityByView?.get(cJ),
            FJ = void 0 !== xJ,
            iJ = nJ.priority,
            hJ = nJ.maxPerTick,
            RJ = [],
            CJ = [];
          if (FJ || void 0 !== iJ) {
            const cJ = [],
              eJ = [];
            let sJ = 0;
            for (const nJ of WJ) {
              const WJ = ZJ[SJ](nJ);
              if (void 0 === WJ) {
                CJ.push(nJ);
                continue
              }
              const PJ = FJ ? xJ(WJ) : iJ(JJ, WJ);
              if (sJ < hJ) {
                let JJ = sJ++;
                for (; JJ > 0 && eJ[JJ - 1] < PJ;) eJ[JJ] = eJ[JJ - 1], cJ[JJ] = cJ[JJ - 1], JJ--;
                eJ[JJ] = PJ, cJ[JJ] = nJ
              } else if (PJ > eJ[hJ - 1]) {
                let JJ = hJ - 1;
                for (; JJ > 0 && eJ[JJ - 1] < PJ;) eJ[JJ] = eJ[JJ - 1], cJ[JJ] = cJ[JJ - 1], JJ--;
                eJ[JJ] = PJ, cJ[JJ] = nJ
              }
            }
            for (let JJ = 0; JJ < sJ; JJ++) RJ.push(cJ[JJ])
          } else
            for (const JJ of WJ) {
              if (RJ.length >= hJ) break;
              RJ.push(JJ)
            }
          for (const JJ of CJ) WJ.delete(JJ);
          const gJ = RJ.length;
          let pJ = nJ.sentByView.get(cJ);
          void 0 === pJ && (pJ = new Set, nJ.sentByView.set(cJ, pJ));
          for (let cJ = 0; cJ < gJ; cJ++) {
            const eJ = RJ[cJ],
              nJ = ZJ[SJ](eJ);
            if (void 0 === nJ) {
              WJ.delete(eJ);
              continue
            }
            JJ._addImmediate(nJ);
            const xJ = nJ[tJ];
            if (void 0 !== xJ) {
              const ZJ = nJ[PJ];
              let cJ = JJ.changes.get(ZJ);
              void 0 === cJ && (cJ = new Map, JJ.changes.set(ZJ, cJ));
              const eJ = xJ.metadata;
              xJ.forEachLive((JJ => {
                mZ.hasUnreliableAtIndex(eJ, JJ) || cJ.set(JJ, sJ.ADD)
              }))
            }
            WJ.delete(eJ), pJ.add(eJ)
          }
        }
      }
      discardChanges() {
        const JJ = this.root.changes;
        let ZJ = JJ.next;
        const cJ = this.root;
        for (; ZJ;) {
          const JJ = ZJ.next;
          ZJ.changeTree.endEncode(), cJ.releaseNode(ZJ), ZJ = JJ
        }
        JJ.next = void 0, JJ.tail = void 0
      }
      discardUnreliableChanges() {
        const JJ = this.root.unreliableChanges;
        let ZJ = JJ.next;
        const cJ = this.root;
        for (; ZJ;) {
          const JJ = ZJ.next;
          ZJ.changeTree.endEncodeUnreliable(), cJ.releaseNode(ZJ), ZJ = JJ
        }
        JJ.next = void 0, JJ.tail = void 0
      }
      tryEncodeTypeId(JJ, ZJ, cJ, eJ) {
        const sJ = this.context.getTypeId(ZJ),
          nJ = this.context.getTypeId(cJ);
        void 0 !== nJ ? sJ !== nJ && (JJ[eJ.offset++] = 213, ZZ.number(JJ, nJ, eJ)) : console.warn(`@colyseus/schema WARNING: Class "${cJ.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const JJ = this.root;
        if (0 === JJ.streamTrees.size) return !1;
        const ZJ = 0 === JJ.activeViews.size;
        for (const cJ of JJ.streamTrees)
          if (ZJ ? QZ(cJ) : zZ(cJ, JJ)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class De extends Error {
      constructor(JJ) {
        super(JJ), this.name = "DecodingWarning"
      }
    }
    const Be = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class re {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(JJ, ZJ) {
        let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(JJ, ZJ), void 0 === ZJ[PJ] ? (Be.value = JJ, Object.defineProperty(ZJ, PJ, Be)) : ZJ[PJ] !== JJ && (ZJ[PJ] = JJ), cJ && (this.refCount[JJ] = (this.refCount[JJ] || 0) + 1), this.deletedRefs.has(JJ) && this.deletedRefs.delete(JJ)
      }
      removeRef(JJ) {
        const ZJ = this.refCount[JJ];
        if (void 0 !== ZJ)
          if (0 !== ZJ)(this.refCount[JJ] = ZJ - 1) <= 0 && this.deletedRefs.add(JJ);
          else try {
            const ZJ = this.refs.get(JJ);
            throw new De(`trying to remove refId '${JJ}' with 0 refCount (${ZJ.constructor.name}: ${JSON.stringify(ZJ)})`)
          } catch (Ws) {
            console.warn(Ws)
          } else try {
            throw new De("trying to remove refId that doesn't exist: " + JJ)
          } catch (Ws) {
            console.warn(Ws)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((JJ => {
          if (this.refCount[JJ] > 0) return;
          const ZJ = this.refs.get(JJ),
            cJ = ZJ.constructor[Symbol.metadata];
          if (null != cJ)
            for (const eJ in cJ) {
              const JJ = ZJ[cJ[eJ].name];
              if ("object" === typeof JJ && JJ) {
                const ZJ = JJ[PJ];
                void 0 === ZJ || this.deletedRefs.has(ZJ) || this.removeRef(ZJ)
              }
            } else "function" === typeof ZJ[gJ] && Array.from(ZJ.values()).forEach((JJ => {
              const ZJ = JJ[PJ];
              void 0 === ZJ || this.deletedRefs.has(ZJ) || this.removeRef(ZJ)
            }));
          this.refs.delete(JJ), delete this.refCount[JJ], delete this.callbacks[JJ]
        })), this.deletedRefs.clear()
      }
      addCallback(JJ, ZJ, cJ) {
        if (void 0 === JJ) {
          const JJ = "number" === typeof ZJ ? sJ[ZJ] : ZJ;
          throw new Error(`Can't addCallback on '${JJ}' (refId is undefined)`)
        }
        return this.callbacks[JJ] || (this.callbacks[JJ] = {}), this.callbacks[JJ][ZJ] || (this.callbacks[JJ][ZJ] = []), this.callbacks[JJ][ZJ].push(cJ), () => this.removeCallback(JJ, ZJ, cJ)
      }
      removeCallback(JJ, ZJ, cJ) {
        const eJ = this.callbacks?.[JJ]?.[ZJ]?.indexOf(cJ);
        void 0 !== eJ && -1 !== eJ && Ve(this.callbacks[JJ][ZJ], eJ)
      }
    }
    class me {
      context;
      state;
      root;
      currentRefId = 0;
      mG;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(JJ, ZJ) {
        this.setState(JJ), this.context = ZJ || new KZ(JJ.constructor)
      }
      setState(JJ) {
        this.state = JJ, this.root = new re, this.root.addRef(0, JJ)
      }
      decode(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const sJ = void 0 !== this.mG ? [] : null,
          nJ = this.root,
          WJ = JJ.byteLength;
        let PJ = cJ.constructor[iJ];
        for (this.currentRefId = 0; ZJ.offset < WJ;) {
          if (JJ[ZJ.offset] == eJ) {
            ZJ.offset++, cJ[IJ]?.();
            const eJ = jZ.number(JJ, ZJ),
              sJ = nJ.refs.get(eJ);
            sJ ? (cJ = sJ, PJ = cJ.constructor[iJ], this.currentRefId = eJ) : (console.error(`"refId" not found: ${eJ}`, {
              previousRef: cJ,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(JJ, ZJ, WJ));
            continue
          } - 1 !== PJ(this, JJ, ZJ, cJ, sJ) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(JJ, ZJ, WJ))
        }
        return cJ[IJ]?.(), null !== this.resyncVisited && function(JJ, ZJ) {
          JJ.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : Kc(JJ, JJ.state, new Set, ZJ)
        }(this, sJ), null !== sJ && this.mG?.(sJ), nJ.garbageCollectDeletedRefs(), sJ
      }
      decodeResync(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(JJ, ZJ)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(JJ, ZJ, cJ) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const sJ = {
          offset: ZJ.offset
        };
        for (; ZJ.offset < cJ && (JJ[ZJ.offset] !== eJ || (sJ.offset = ZJ.offset + 1, !this.root.refs.has(jZ.number(JJ, sJ))));) ZJ.offset++
      }
      getInstanceType(JJ, ZJ, cJ) {
        let eJ;
        if (213 === JJ[ZJ.offset]) {
          ZJ.offset++;
          const cJ = jZ.number(JJ, ZJ);
          eJ = this.context.get(cJ)
        }
        return eJ || cJ
      }
      createInstanceOfType(JJ) {
        return JJ.initializeForDecoder()
      }
      removeChildRefs(JJ, ZJ) {
        const cJ = "string" !== typeof JJ[gJ],
          eJ = JJ[PJ];
        JJ.forEach(((nJ, WJ) => {
          ZJ?.push({
            ref: JJ,
            refId: eJ,
            op: sJ.DELETE,
            field: WJ,
            value: void 0,
            previousValue: nJ
          }), cJ && this.root.removeRef(nJ[PJ])
        }))
      }
    }
    const fe = He({
        min: Re.float64(),
        max: Re.float64(),
        bits: Re.uint8(),
        mode: Re.uint8()
      }, "QuantizedDescriptor"),
      Xe = He({
        name: Re.string(),
        type: Re.string(),
        referencedType: Re.number(),
        childPrimitive: Re.string(),
        quantized: Re.ref(fe).optional()
      }, "ReflectionField"),
      Ue = He({
        id: Re.number(),
        extendsId: Re.number(),
        fields: Re.array(Xe)
      }, "ReflectionType"),
      Te = He({
        types: Re.array(Ue),
        rootType: Re.number()
      }, "Reflection");

    function oe(JJ) {
      const ZJ = JJ.root,
        cJ = ZJ.callbacks,
        eJ = new WeakMap;
      let nJ;

      function WJ(JJ, cJ) {
        let FJ = cJ.instance?.constructor[Symbol.metadata] || JJ,
          iJ = cJ.instance && "function" === typeof cJ.instance.forEach || JJ && !ve.is(JJ);
        if (FJ && !iJ) {
          const JJ = function(JJ, sJ, WJ, xJ) {
            return xJ && void 0 !== cJ.instance[sJ] && !eJ.has(nJ) && WJ(cJ.instance[sJ], void 0), ZJ.addCallback(JJ[PJ], sJ, WJ)
          };
          return new Proxy({
            listen: function(ZJ, sJ) {
              let WJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (cJ.instance) return JJ(cJ.instance, ZJ, sJ, WJ);
              {
                let PJ = () => {};
                return cJ.onInstanceAvailable(((cJ, xJ) => {
                  PJ = JJ(cJ, ZJ, sJ, WJ && xJ && !eJ.has(nJ))
                })), () => PJ()
              }
            },
            onChange: function(JJ) {
              return ZJ.addCallback(cJ.instance[PJ], sJ.REPLACE, JJ)
            },
            bindTo: function(JJ, eJ) {
              return eJ || (eJ = Object.keys(FJ).map((JJ => FJ[JJ].name))), ZJ.addCallback(cJ.instance[PJ], sJ.REPLACE, (() => {
                eJ.forEach((ZJ => JJ[ZJ] = cJ.instance[ZJ]))
              }))
            }
          }, {
            get(JJ, ZJ) {
              const eJ = FJ[FJ[ZJ]];
              if (eJ) {
                const JJ = cJ.instance?.[ZJ],
                  sJ = eJ => {
                    const sJ = xJ(cJ.instance).listen(ZJ, ((JJ, ZJ) => {
                      eJ(JJ, !1), sJ?.()
                    }), !1);
                    void 0 !== JJ?.[PJ] && eJ(JJ, !0)
                  };
                return WJ(eJ.type, {
                  instance: void 0 !== JJ?.[PJ] && JJ,
                  parentInstance: cJ.instance,
                  onInstanceAvailable: sJ
                })
              }
              return JJ[ZJ]
            },
            has: (JJ, ZJ) => void 0 !== FJ[ZJ],
            set(JJ, ZJ, cJ) {
              throw new Error("not allowed")
            },
            deleteProperty(JJ, ZJ) {
              throw new Error("not allowed")
            }
          })
        } {
          const JJ = function(JJ, cJ, WJ) {
              return WJ && JJ.forEach(((JJ, ZJ) => cJ(JJ, ZJ))), ZJ.addCallback(JJ[PJ], sJ.ADD, ((JJ, ZJ) => {
                eJ.set(cJ, !0), nJ = cJ, cJ(JJ, ZJ), eJ.delete(cJ), nJ = void 0
              }))
            },
            WJ = function(JJ, cJ) {
              return ZJ.addCallback(JJ[PJ], sJ.DELETE, cJ)
            },
            xJ = function(JJ, cJ) {
              return ZJ.addCallback(JJ[PJ], sJ.REPLACE, cJ)
            };
          return new Proxy({
            qE: function(ZJ) {
              let sJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (cJ.instance) return JJ(cJ.instance, ZJ, sJ && !eJ.has(nJ));
              if (cJ.onInstanceAvailable) {
                let WJ = () => {};
                return cJ.onInstanceAvailable(((cJ, PJ) => {
                  WJ = JJ(cJ, ZJ, sJ && PJ && !eJ.has(nJ))
                })), () => WJ()
              }
            },
            wG: function(JJ) {
              if (cJ.instance) return WJ(cJ.instance, JJ);
              if (cJ.onInstanceAvailable) {
                let ZJ = () => {};
                return cJ.onInstanceAvailable((cJ => {
                  ZJ = WJ(cJ, JJ)
                })), () => ZJ()
              }
            },
            onChange: function(JJ) {
              if (cJ.instance) return xJ(cJ.instance, JJ);
              if (cJ.onInstanceAvailable) {
                let ZJ = () => {};
                return cJ.onInstanceAvailable((cJ => {
                  ZJ = xJ(cJ, JJ)
                })), () => ZJ()
              }
            }
          }, {
            get(JJ, ZJ) {
              if (!JJ[ZJ]) throw new Error(`Can't access '${ZJ}' through callback proxy. access the instance directly.`);
              return JJ[ZJ]
            },
            has: (JJ, ZJ) => void 0 !== JJ[ZJ],
            set(JJ, ZJ, cJ) {
              throw new Error("not allowed")
            },
            deleteProperty(JJ, ZJ) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function xJ(JJ) {
        return WJ(void 0, {
          instance: JJ
        })
      }
      return JJ.mG = function(JJ) {
        const ZJ = new Set;
        for (let eJ = 0, nJ = JJ.length; eJ < nJ; eJ++) {
          const nJ = JJ[eJ],
            WJ = nJ.refId,
            xJ = nJ.ref,
            FJ = cJ[WJ];
          if (FJ) {
            if ((nJ.op & sJ.DELETE) === sJ.DELETE && ve.isSchema(nJ.previousValue)) {
              const JJ = cJ[nJ.previousValue[PJ]]?.[sJ.DELETE];
              for (let ZJ = JJ?.length - 1; ZJ >= 0; ZJ--) JJ[ZJ]()
            }
            if (ve.isSchema(xJ)) {
              if (!ZJ.has(WJ)) {
                const JJ = FJ?.[sJ.REPLACE];
                for (let ZJ = JJ?.length - 1; ZJ >= 0; ZJ--) JJ[ZJ]()
              }
              if (FJ.hasOwnProperty(nJ.field)) {
                const JJ = FJ[nJ.field];
                for (let ZJ = JJ?.length - 1; ZJ >= 0; ZJ--) JJ[ZJ](nJ.value, nJ.previousValue)
              }
            } else {
              if ((nJ.op & sJ.DELETE) === sJ.DELETE) {
                if (void 0 !== nJ.previousValue) {
                  const JJ = FJ[sJ.DELETE];
                  for (let ZJ = JJ?.length - 1; ZJ >= 0; ZJ--) JJ[ZJ](nJ.previousValue, nJ.dynamicIndex ?? nJ.field)
                }
                if ((nJ.op & sJ.ADD) === sJ.ADD) {
                  const JJ = FJ[sJ.ADD];
                  for (let ZJ = JJ?.length - 1; ZJ >= 0; ZJ--) JJ[ZJ](nJ.value, nJ.dynamicIndex ?? nJ.field)
                }
              } else if ((nJ.op & sJ.ADD) === sJ.ADD && nJ.previousValue !== nJ.value) {
                const JJ = FJ[sJ.ADD];
                for (let ZJ = JJ?.length - 1; ZJ >= 0; ZJ--) JJ[ZJ](nJ.value, nJ.dynamicIndex ?? nJ.field)
              }
              if (nJ.value !== nJ.previousValue && (void 0 !== nJ.value || void 0 !== nJ.previousValue)) {
                const JJ = FJ[sJ.REPLACE];
                for (let ZJ = JJ?.length - 1; ZJ >= 0; ZJ--) JJ[ZJ](nJ.value, nJ.dynamicIndex ?? nJ.field)
              }
            }
            ZJ.add(WJ)
          }
        }
      }, xJ
    }

    function Zs(JJ, ZJ) {
      JJ.mG = ZJ
    }
    Te.encode = function(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const cJ = JJ.context,
        eJ = new Te,
        sJ = new ye(eJ),
        nJ = cJ.schemas.get(JJ.state.constructor);
      nJ > 0 && (eJ.rootType = nJ);
      const WJ = new Set,
        PJ = {},
        xJ = JJ => {
          if (void 0 === JJ.extendsId || WJ.has(JJ.extendsId)) {
            WJ.add(JJ.id), eJ.types.push(JJ);
            const ZJ = PJ[JJ.id];
            void 0 !== ZJ && (delete PJ[JJ.id], ZJ.forEach((JJ => xJ(JJ))))
          } else void 0 === PJ[JJ.extendsId] && (PJ[JJ.extendsId] = []), PJ[JJ.extendsId].push(JJ)
        };
      cJ.schemas.forEach(((JJ, ZJ) => {
        const eJ = new Ue;
        eJ.id = Number(JJ);
        const sJ = Object.getPrototypeOf(ZJ);
        sJ !== ve && (eJ.extendsId = cJ.schemas.get(sJ));
        const nJ = ZJ[Symbol.metadata];
        if (nJ !== sJ[Symbol.metadata]) {
          const JJ = nJ[HJ] ?? -1;
          for (let ZJ = 0; ZJ <= JJ; ZJ++) {
            const JJ = nJ[ZJ];
            if (void 0 === JJ) continue;
            const sJ = JJ.name;
            if (!Object.prototype.hasOwnProperty.call(nJ, sJ)) continue;
            const WJ = new Xe;
            let PJ;
            if (WJ.name = sJ, "string" === typeof JJ.type) PJ = JJ.type;
            else if (MZ(JJ.type)) {
              const ZJ = JJ.type.quantized;
              PJ = "quantized";
              const cJ = new fe;
              cJ.min = ZJ.min, cJ.max = ZJ.max, cJ.bits = ZJ.bits, cJ.mode = ZJ.wrap ? 1 : 0, WJ.quantized = cJ
            } else {
              let ZJ;
              ve.is(JJ.type) ? (PJ = "ref", ZJ = JJ.type) : (PJ = Object.keys(JJ.type)[0], "string" === typeof JJ.type[PJ] ? WJ.childPrimitive = JJ.type[PJ] : ZJ = JJ.type[PJ]), WJ.referencedType = ZJ ? cJ.getTypeId(ZJ) : -1
            }
            WJ.type = PJ, eJ.fields.push(WJ)
          }
        }
        xJ(eJ)
      }));
      for (const FJ in PJ) PJ[FJ].forEach((JJ => eJ.types.push(JJ)));
      return sJ.encodeAll(ZJ).slice(0, ZJ.offset)
    }, Te.decode = function(JJ, ZJ) {
      const cJ = new Te;
      new me(cJ).decode(JJ, ZJ);
      const eJ = new KZ;
      cJ.types.forEach((JJ => {
        const ZJ = eJ.get(JJ.extendsId) ?? ve,
          cJ = class extends ZJ {};
        KZ.register(cJ), eJ.add(cJ, JJ.id)
      }), {});
      cJ.types.forEach((JJ => {
        const ZJ = eJ.get(JJ.id),
          sJ = mZ.initialize(ZJ),
          nJ = [];
        let WJ = JJ;
        do {
          nJ.push(WJ), WJ = cJ.types.find((JJ => JJ.id === WJ.extendsId))
        } while (WJ);
        let PJ = 0;
        nJ.reverse().forEach((JJ => {
          ((JJ, ZJ, cJ) => {
            ZJ.fields.forEach(((ZJ, sJ) => {
              const nJ = cJ + sJ;
              if (void 0 !== ZJ.quantized) {
                const cJ = ZJ.quantized;
                mZ.addField(JJ, nJ, ZJ.name, {
                  quantized: dZ({
                    min: cJ.min,
                    max: cJ.max,
                    bits: cJ.bits,
                    mode: 1 === cJ.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== ZJ.referencedType) {
                const cJ = ZJ.type,
                  sJ = eJ.get(ZJ.referencedType) ?? ZJ.childPrimitive;
                "ref" === cJ ? mZ.addField(JJ, nJ, ZJ.name, sJ) : mZ.addField(JJ, nJ, ZJ.name, {
                  [cJ]: sJ
                })
              } else mZ.addField(JJ, nJ, ZJ.name, ZJ.type)
            }))
          })(sJ, JJ, PJ), PJ += JJ.fields.length
        }))
      }));
      const sJ = new(eJ.get(cJ.rootType || 0));
      return new me(sJ, eJ)
    }, Te.makeEncodable = function(JJ) {
      const ZJ = JJ[Symbol.metadata];
      if (!ZJ) return JJ;
      const cJ = ZJ[HJ];
      if (void 0 === cJ) return JJ;
      for (let eJ = 0; eJ <= cJ; eJ++) {
        const cJ = ZJ[eJ];
        cJ && mZ.defineField(JJ, ZJ, eJ, cJ.name, cJ.type)
      }
      return Object.prototype.hasOwnProperty.call(JJ, bJ) && delete JJ[bJ], JJ
    };
    class cs {
      Hh;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(JJ) {
        this.Hh = JJ, this.Hh.mG = this.mG.bind(this)
      }
      get callbacks() {
        return this.Hh.root.callbacks
      }
      get state() {
        return this.Hh.state
      }
      addCallback(JJ, ZJ, cJ) {
        return this.Hh.root.addCallback(JJ, ZJ, cJ)
      }
      addCallbackOrWaitCollectionAvailable(JJ, ZJ, cJ, eJ) {
        let nJ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          WJ = () => {};
        const xJ = () => WJ(),
          FJ = JJ[ZJ];
        if (FJ && void 0 !== FJ[PJ]) return nJ = nJ && !1 === this.isTriggering, cJ === sJ.ADD && nJ && FJ.forEach(((JJ, ZJ) => {
          eJ(JJ, ZJ)
        })), this.addCallback(FJ[PJ], cJ, eJ);
        {
          let sJ;
          return sJ = this.addCallback(JJ[PJ], ZJ, ((JJ, ZJ) => {
            null !== JJ && void 0 !== JJ && (sJ(), WJ = this.addCallback(JJ[PJ], cJ, eJ))
          })), WJ = sJ, xJ
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(JJ, ZJ, cJ) {
        let eJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        eJ = eJ && !1 === this.isTriggering;
        const sJ = JJ[ZJ];
        return eJ && null !== sJ && void 0 !== sJ && cJ(sJ, void 0), this.addCallback(JJ[PJ], ZJ, cJ)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const JJ = arguments.length <= 0 ? void 0 : arguments[0],
            ZJ = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(JJ[PJ], sJ.REPLACE, ZJ)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], sJ.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], sJ.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      qE() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], sJ.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], sJ.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      wG() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], sJ.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], sJ.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(JJ, ZJ, cJ) {
        let eJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const nJ = JJ.constructor[Symbol.metadata];
        cJ || (cJ = Object.keys(nJ).filter((JJ => !isNaN(Number(JJ)))).map((JJ => nJ[JJ].name)));
        const WJ = () => {
          for (const eJ of cJ) {
            const cJ = JJ[eJ];
            void 0 !== cJ && (ZJ[eJ] = cJ)
          }
        };
        return eJ && WJ(), this.addCallback(JJ[PJ], sJ.REPLACE, WJ)
      }
      mG(JJ) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let ZJ = 0, cJ = JJ.length; ZJ < cJ; ZJ++) {
          const cJ = JJ[ZJ],
            eJ = cJ.refId,
            nJ = cJ.ref,
            WJ = this.callbacks[eJ];
          if (WJ) {
            if ((cJ.op & sJ.DELETE) === sJ.DELETE && ve.isSchema(cJ.previousValue)) {
              const JJ = cJ.previousValue[PJ],
                ZJ = this.callbacks[JJ]?.[sJ.DELETE];
              if (ZJ)
                for (let cJ = ZJ.length - 1; cJ >= 0; cJ--) try {
                  ZJ[cJ]()
                } catch (Ws) {
                  console.error(Ws)
                }
            }
            if (ve.isSchema(nJ)) {
              if (!this.uniqueRefIds.has(eJ)) {
                const JJ = WJ[sJ.REPLACE];
                if (JJ)
                  for (let ZJ = JJ.length - 1; ZJ >= 0; ZJ--) try {
                    JJ[ZJ]()
                  } catch (Ws) {
                    console.error(Ws)
                  }
              }
              const JJ = WJ[cJ.field];
              if (JJ)
                for (let ZJ = JJ.length - 1; ZJ >= 0; ZJ--) try {
                  JJ[ZJ](cJ.value, cJ.previousValue)
                } catch (Ws) {
                  console.error(Ws)
                }
            } else {
              const JJ = cJ.dynamicIndex ?? cJ.field;
              if ((cJ.op & sJ.DELETE) === sJ.DELETE) {
                if (void 0 !== cJ.previousValue) {
                  const ZJ = WJ[sJ.DELETE];
                  if (ZJ)
                    for (let eJ = ZJ.length - 1; eJ >= 0; eJ--) try {
                      ZJ[eJ](cJ.previousValue, JJ)
                    } catch (Ws) {
                      console.error(Ws)
                    }
                }
                if ((cJ.op & sJ.ADD) === sJ.ADD) {
                  const ZJ = WJ[sJ.ADD];
                  if (ZJ)
                    for (let eJ = ZJ.length - 1; eJ >= 0; eJ--) try {
                      ZJ[eJ](cJ.value, JJ)
                    } catch (Ws) {
                      console.error(Ws)
                    }
                }
              } else if ((cJ.op & sJ.ADD) === sJ.ADD && cJ.previousValue !== cJ.value) {
                const ZJ = WJ[sJ.ADD];
                if (ZJ)
                  for (let eJ = ZJ.length - 1; eJ >= 0; eJ--) try {
                    ZJ[eJ](cJ.value, JJ)
                  } catch (Ws) {
                    console.error(Ws)
                  }
              }
              if (cJ.value !== cJ.previousValue) {
                const ZJ = WJ[sJ.REPLACE];
                if (ZJ)
                  for (let eJ = ZJ.length - 1; eJ >= 0; eJ--) try {
                    ZJ[eJ](JJ, cJ.value)
                  } catch (Ws) {
                    console.error(Ws)
                  }
              }
            }
            this.uniqueRefIds.add(eJ)
          }
        }
        this.isTriggering = !1
      }
    }
    const es = {
      get(JJ) {
        if (JJ instanceof me) return new cs(JJ);
        if ("Hh" in JJ.bq) return new cs(JJ.bq.Hh);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(JJ) {
        if (JJ instanceof me) return oe(JJ);
        if ("Hh" in JJ.bq) return oe(JJ.bq.Hh);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (JJ, ZJ) => Zs(JJ, ZJ)
    };
    class ss {
      _free = [];
      _factory;
      _maxSize;
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = JJ, this._maxSize = ZJ.maxSize ?? 1 / 0;
        const cJ = ZJ.preallocate ?? 0;
        for (let eJ = 0; eJ < cJ; eJ++) this._free.push(JJ())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(JJ) {
        ve.reset(JJ), this._free.length < this._maxSize && this._free.push(JJ)
      }
      get size() {
        return this._free.length
      }
    }

    function ns(JJ) {
      return new ss((() => new JJ), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    LZ("map", {
      constructor: se
    }), LZ("array", {
      constructor: ce
    }), LZ("set", {
      constructor: We
    }), LZ("collection", {
      constructor: ne
    })
  },
  10440: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      __addDisposableResource: () => MJ,
      __assign: () => nJ,
      __asyncDelegator: () => EJ,
      __asyncGenerator: () => bJ,
      __asyncValues: () => HJ,
      __await: () => AJ,
      __awaiter: () => CJ,
      __classPrivateFieldGet: () => GJ,
      __classPrivateFieldIn: () => dJ,
      __classPrivateFieldSet: () => kJ,
      __createBinding: () => gJ,
      __decorate: () => PJ,
      __disposeResources: () => uJ,
      __esDecorate: () => FJ,
      __exportStar: () => pJ,
      __extends: () => sJ,
      __generator: () => tJ,
      __importDefault: () => VJ,
      __importStar: () => QJ,
      __makeTemplateObject: () => aJ,
      __metadata: () => RJ,
      __param: () => xJ,
      __propKey: () => hJ,
      __read: () => jJ,
      __rest: () => WJ,
      __rewriteRelativeImportExtension: () => OJ,
      __runInitializers: () => iJ,
      __setFunctionName: () => SJ,
      __spread: () => IJ,
      __spreadArray: () => LJ,
      __spreadArrays: () => wJ,
      __values: () => qJ,
      default: () => KJ
    });
    var eJ = function(JJ, ZJ) {
      return eJ = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(JJ, ZJ) {
        JJ.__proto__ = ZJ
      } || function(JJ, ZJ) {
        for (var cJ in ZJ) Object.prototype.hasOwnProperty.call(ZJ, cJ) && (JJ[cJ] = ZJ[cJ])
      }, eJ(JJ, ZJ)
    };

    function sJ(JJ, ZJ) {
      if ("function" !== typeof ZJ && null !== ZJ) throw new TypeError("Class extends value " + String(ZJ) + " is not a constructor or null");

      function cJ() {
        this.constructor = JJ
      }
      eJ(JJ, ZJ), JJ.prototype = null === ZJ ? Object.create(ZJ) : (cJ.prototype = ZJ.prototype, new cJ)
    }
    var nJ = function() {
      return nJ = Object.assign || function(JJ) {
        for (var ZJ, cJ = 1, eJ = arguments.length; cJ < eJ; cJ++)
          for (var sJ in ZJ = arguments[cJ]) Object.prototype.hasOwnProperty.call(ZJ, sJ) && (JJ[sJ] = ZJ[sJ]);
        return JJ
      }, nJ.apply(this, arguments)
    };

    function WJ(JJ, ZJ) {
      var cJ = {};
      for (var eJ in JJ) Object.prototype.hasOwnProperty.call(JJ, eJ) && ZJ.indexOf(eJ) < 0 && (cJ[eJ] = JJ[eJ]);
      if (null != JJ && "function" === typeof Object.getOwnPropertySymbols) {
        var sJ = 0;
        for (eJ = Object.getOwnPropertySymbols(JJ); sJ < eJ.length; sJ++) ZJ.indexOf(eJ[sJ]) < 0 && Object.prototype.propertyIsEnumerable.call(JJ, eJ[sJ]) && (cJ[eJ[sJ]] = JJ[eJ[sJ]])
      }
      return cJ
    }

    function PJ(JJ, ZJ, cJ, eJ) {
      var sJ, nJ = arguments.length,
        WJ = nJ < 3 ? ZJ : null === eJ ? eJ = Object.getOwnPropertyDescriptor(ZJ, cJ) : eJ;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) WJ = Reflect.decorate(JJ, ZJ, cJ, eJ);
      else
        for (var PJ = JJ.length - 1; PJ >= 0; PJ--)(sJ = JJ[PJ]) && (WJ = (nJ < 3 ? sJ(WJ) : nJ > 3 ? sJ(ZJ, cJ, WJ) : sJ(ZJ, cJ)) || WJ);
      return nJ > 3 && WJ && Object.defineProperty(ZJ, cJ, WJ), WJ
    }

    function xJ(JJ, ZJ) {
      return function(cJ, eJ) {
        ZJ(cJ, eJ, JJ)
      }
    }

    function FJ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      function WJ(JJ) {
        if (void 0 !== JJ && "function" !== typeof JJ) throw new TypeError("Function expected");
        return JJ
      }
      for (var PJ, xJ = eJ.kind, FJ = "getter" === xJ ? "get" : "setter" === xJ ? "set" : "value", iJ = !ZJ && JJ ? eJ.static ? JJ : JJ.prototype : null, hJ = ZJ || (iJ ? Object.getOwnPropertyDescriptor(iJ, eJ.name) : {}), SJ = !1, RJ = cJ.length - 1; RJ >= 0; RJ--) {
        var CJ = {};
        for (var tJ in eJ) CJ[tJ] = "access" === tJ ? {} : eJ[tJ];
        for (var tJ in eJ.access) CJ.access[tJ] = eJ.access[tJ];
        CJ.addInitializer = function(JJ) {
          if (SJ) throw new TypeError("Cannot add initializers after decoration has completed");
          nJ.push(WJ(JJ || null))
        };
        var gJ = (0, cJ[RJ])("accessor" === xJ ? {
          get: hJ.get,
          set: hJ.set
        } : hJ[FJ], CJ);
        if ("accessor" === xJ) {
          if (void 0 === gJ) continue;
          if (null === gJ || "object" !== typeof gJ) throw new TypeError("Object expected");
          (PJ = WJ(gJ.get)) && (hJ.get = PJ), (PJ = WJ(gJ.set)) && (hJ.set = PJ), (PJ = WJ(gJ.init)) && sJ.unshift(PJ)
        } else(PJ = WJ(gJ)) && ("field" === xJ ? sJ.unshift(PJ) : hJ[FJ] = PJ)
      }
      iJ && Object.defineProperty(iJ, eJ.name, hJ), SJ = !0
    }

    function iJ(JJ, ZJ, cJ) {
      for (var eJ = arguments.length > 2, sJ = 0; sJ < ZJ.length; sJ++) cJ = eJ ? ZJ[sJ].call(JJ, cJ) : ZJ[sJ].call(JJ);
      return eJ ? cJ : void 0
    }

    function hJ(JJ) {
      return "symbol" === typeof JJ ? JJ : "".concat(JJ)
    }

    function SJ(JJ, ZJ, cJ) {
      return "symbol" === typeof ZJ && (ZJ = ZJ.description ? "[".concat(ZJ.description, "]") : ""), Object.defineProperty(JJ, "name", {
        configurable: !0,
        value: cJ ? "".concat(cJ, " ", ZJ) : ZJ
      })
    }

    function RJ(JJ, ZJ) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(JJ, ZJ)
    }

    function CJ(JJ, ZJ, cJ, eJ) {
      return new(cJ || (cJ = Promise))((function(sJ, nJ) {
        function WJ(JJ) {
          try {
            xJ(eJ.next(JJ))
          } catch (ZJ) {
            nJ(ZJ)
          }
        }

        function PJ(JJ) {
          try {
            xJ(eJ.throw(JJ))
          } catch (ZJ) {
            nJ(ZJ)
          }
        }

        function xJ(JJ) {
          var ZJ;
          JJ.done ? sJ(JJ.value) : (ZJ = JJ.value, ZJ instanceof cJ ? ZJ : new cJ((function(JJ) {
            JJ(ZJ)
          }))).then(WJ, PJ)
        }
        xJ((eJ = eJ.apply(JJ, ZJ || [])).next())
      }))
    }

    function tJ(JJ, ZJ) {
      var cJ, eJ, sJ, nJ = {
          label: 0,
          sent: function() {
            if (1 & sJ[0]) throw sJ[1];
            return sJ[1]
          },
          trys: [],
          ops: []
        },
        WJ = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return WJ.next = PJ(0), WJ.throw = PJ(1), WJ.return = PJ(2), "function" === typeof Symbol && (WJ[Symbol.iterator] = function() {
        return this
      }), WJ;

      function PJ(PJ) {
        return function(xJ) {
          return function(PJ) {
            if (cJ) throw new TypeError("Generator is already executing.");
            for (; WJ && (WJ = 0, PJ[0] && (nJ = 0)), nJ;) try {
              if (cJ = 1, eJ && (sJ = 2 & PJ[0] ? eJ.return : PJ[0] ? eJ.throw || ((sJ = eJ.return) && sJ.call(eJ), 0) : eJ.next) && !(sJ = sJ.call(eJ, PJ[1])).done) return sJ;
              switch (eJ = 0, sJ && (PJ = [2 & PJ[0], sJ.value]), PJ[0]) {
                case 0:
                case 1:
                  sJ = PJ;
                  break;
                case 4:
                  return nJ.label++, {
                    value: PJ[1],
                    done: !1
                  };
                case 5:
                  nJ.label++, eJ = PJ[1], PJ = [0];
                  continue;
                case 7:
                  PJ = nJ.ops.pop(), nJ.trys.pop();
                  continue;
                default:
                  if (!(sJ = (sJ = nJ.trys).length > 0 && sJ[sJ.length - 1]) && (6 === PJ[0] || 2 === PJ[0])) {
                    nJ = 0;
                    continue
                  }
                  if (3 === PJ[0] && (!sJ || PJ[1] > sJ[0] && PJ[1] < sJ[3])) {
                    nJ.label = PJ[1];
                    break
                  }
                  if (6 === PJ[0] && nJ.label < sJ[1]) {
                    nJ.label = sJ[1], sJ = PJ;
                    break
                  }
                  if (sJ && nJ.label < sJ[2]) {
                    nJ.label = sJ[2], nJ.ops.push(PJ);
                    break
                  }
                  sJ[2] && nJ.ops.pop(), nJ.trys.pop();
                  continue
              }
              PJ = ZJ.call(JJ, nJ)
            } catch (xJ) {
              PJ = [6, xJ], eJ = 0
            } finally {
              cJ = sJ = 0
            }
            if (5 & PJ[0]) throw PJ[1];
            return {
              value: PJ[0] ? PJ[1] : void 0,
              done: !0
            }
          }([PJ, xJ])
        }
      }
    }
    var gJ = Object.create ? function(JJ, ZJ, cJ, eJ) {
      void 0 === eJ && (eJ = cJ);
      var sJ = Object.getOwnPropertyDescriptor(ZJ, cJ);
      sJ && !("get" in sJ ? !ZJ.__esModule : sJ.writable || sJ.configurable) || (sJ = {
        enumerable: !0,
        get: function() {
          return ZJ[cJ]
        }
      }), Object.defineProperty(JJ, eJ, sJ)
    } : function(JJ, ZJ, cJ, eJ) {
      void 0 === eJ && (eJ = cJ), JJ[eJ] = ZJ[cJ]
    };

    function pJ(JJ, ZJ) {
      for (var cJ in JJ) "default" === cJ || Object.prototype.hasOwnProperty.call(ZJ, cJ) || gJ(ZJ, JJ, cJ)
    }

    function qJ(JJ) {
      var ZJ = "function" === typeof Symbol && Symbol.iterator,
        cJ = ZJ && JJ[ZJ],
        eJ = 0;
      if (cJ) return cJ.call(JJ);
      if (JJ && "number" === typeof JJ.length) return {
        next: function() {
          return JJ && eJ >= JJ.length && (JJ = void 0), {
            value: JJ && JJ[eJ++],
            done: !JJ
          }
        }
      };
      throw new TypeError(ZJ ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function jJ(JJ, ZJ) {
      var cJ = "function" === typeof Symbol && JJ[Symbol.iterator];
      if (!cJ) return JJ;
      var eJ, sJ, nJ = cJ.call(JJ),
        WJ = [];
      try {
        for (;
          (void 0 === ZJ || ZJ-- > 0) && !(eJ = nJ.next()).done;) WJ.push(eJ.value)
      } catch (PJ) {
        sJ = {
          error: PJ
        }
      } finally {
        try {
          eJ && !eJ.done && (cJ = nJ.return) && cJ.call(nJ)
        } finally {
          if (sJ) throw sJ.error
        }
      }
      return WJ
    }

    function IJ() {
      for (var JJ = [], ZJ = 0; ZJ < arguments.length; ZJ++) JJ = JJ.concat(jJ(arguments[ZJ]));
      return JJ
    }

    function wJ() {
      for (var JJ = 0, ZJ = 0, cJ = arguments.length; ZJ < cJ; ZJ++) JJ += arguments[ZJ].length;
      var eJ = Array(JJ),
        sJ = 0;
      for (ZJ = 0; ZJ < cJ; ZJ++)
        for (var nJ = arguments[ZJ], WJ = 0, PJ = nJ.length; WJ < PJ; WJ++, sJ++) eJ[sJ] = nJ[WJ];
      return eJ
    }

    function LJ(JJ, ZJ, cJ) {
      if (cJ || 2 === arguments.length)
        for (var eJ, sJ = 0, nJ = ZJ.length; sJ < nJ; sJ++) !eJ && sJ in ZJ || (eJ || (eJ = Array.prototype.slice.call(ZJ, 0, sJ)), eJ[sJ] = ZJ[sJ]);
      return JJ.concat(eJ || Array.prototype.slice.call(ZJ))
    }

    function AJ(JJ) {
      return this instanceof AJ ? (this.v = JJ, this) : new AJ(JJ)
    }

    function bJ(JJ, ZJ, cJ) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var eJ, sJ = cJ.apply(JJ, ZJ || []),
        nJ = [];
      return eJ = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), WJ("next"), WJ("throw"), WJ("return", (function(JJ) {
        return function(ZJ) {
          return Promise.resolve(ZJ).then(JJ, FJ)
        }
      })), eJ[Symbol.asyncIterator] = function() {
        return this
      }, eJ;

      function WJ(JJ, ZJ) {
        sJ[JJ] && (eJ[JJ] = function(ZJ) {
          return new Promise((function(cJ, eJ) {
            nJ.push([JJ, ZJ, cJ, eJ]) > 1 || PJ(JJ, ZJ)
          }))
        }, ZJ && (eJ[JJ] = ZJ(eJ[JJ])))
      }

      function PJ(JJ, ZJ) {
        try {
          (cJ = sJ[JJ](ZJ)).value instanceof AJ ? Promise.resolve(cJ.value.v).then(xJ, FJ) : iJ(nJ[0][2], cJ)
        } catch (eJ) {
          iJ(nJ[0][3], eJ)
        }
        var cJ
      }

      function xJ(JJ) {
        PJ("next", JJ)
      }

      function FJ(JJ) {
        PJ("throw", JJ)
      }

      function iJ(JJ, ZJ) {
        JJ(ZJ), nJ.shift(), nJ.length && PJ(nJ[0][0], nJ[0][1])
      }
    }

    function EJ(JJ) {
      var ZJ, cJ;
      return ZJ = {}, eJ("next"), eJ("throw", (function(JJ) {
        throw JJ
      })), eJ("return"), ZJ[Symbol.iterator] = function() {
        return this
      }, ZJ;

      function eJ(eJ, sJ) {
        ZJ[eJ] = JJ[eJ] ? function(ZJ) {
          return (cJ = !cJ) ? {
            value: AJ(JJ[eJ](ZJ)),
            done: !1
          } : sJ ? sJ(ZJ) : ZJ
        } : sJ
      }
    }

    function HJ(JJ) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var ZJ, cJ = JJ[Symbol.asyncIterator];
      return cJ ? cJ.call(JJ) : (JJ = qJ(JJ), ZJ = {}, eJ("next"), eJ("throw"), eJ("return"), ZJ[Symbol.asyncIterator] = function() {
        return this
      }, ZJ);

      function eJ(cJ) {
        ZJ[cJ] = JJ[cJ] && function(ZJ) {
          return new Promise((function(eJ, sJ) {
            (function(JJ, ZJ, cJ, eJ) {
              Promise.resolve(eJ).then((function(ZJ) {
                JJ({
                  value: ZJ,
                  done: cJ
                })
              }), ZJ)
            })(eJ, sJ, (ZJ = JJ[cJ](ZJ)).done, ZJ.value)
          }))
        }
      }
    }

    function aJ(JJ, ZJ) {
      return Object.defineProperty ? Object.defineProperty(JJ, "raw", {
        value: ZJ
      }) : JJ.raw = ZJ, JJ
    }
    var vJ = Object.create ? function(JJ, ZJ) {
        Object.defineProperty(JJ, "default", {
          enumerable: !0,
          value: ZJ
        })
      } : function(JJ, ZJ) {
        JJ.default = ZJ
      },
      zJ = function(JJ) {
        return zJ = Object.getOwnPropertyNames || function(JJ) {
          var ZJ = [];
          for (var cJ in JJ) Object.prototype.hasOwnProperty.call(JJ, cJ) && (ZJ[ZJ.length] = cJ);
          return ZJ
        }, zJ(JJ)
      };

    function QJ(JJ) {
      if (JJ && JJ.__esModule) return JJ;
      var ZJ = {};
      if (null != JJ)
        for (var cJ = zJ(JJ), eJ = 0; eJ < cJ.length; eJ++) "default" !== cJ[eJ] && gJ(ZJ, JJ, cJ[eJ]);
      return vJ(ZJ, JJ), ZJ
    }

    function VJ(JJ) {
      return JJ && JJ.__esModule ? JJ : {
        default: JJ
      }
    }

    function GJ(JJ, ZJ, cJ, eJ) {
      if ("a" === cJ && !eJ) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof ZJ ? JJ !== ZJ || !eJ : !ZJ.has(JJ)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === cJ ? eJ : "a" === cJ ? eJ.call(JJ) : eJ ? eJ.value : ZJ.get(JJ)
    }

    function kJ(JJ, ZJ, cJ, eJ, sJ) {
      if ("m" === eJ) throw new TypeError("Private method is not writable");
      if ("a" === eJ && !sJ) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof ZJ ? JJ !== ZJ || !sJ : !ZJ.has(JJ)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === eJ ? sJ.call(JJ, cJ) : sJ ? sJ.value = cJ : ZJ.set(JJ, cJ), cJ
    }

    function dJ(JJ, ZJ) {
      if (null === ZJ || "object" !== typeof ZJ && "function" !== typeof ZJ) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof JJ ? ZJ === JJ : JJ.has(ZJ)
    }

    function MJ(JJ, ZJ, cJ) {
      if (null !== ZJ && void 0 !== ZJ) {
        if ("object" !== typeof ZJ && "function" !== typeof ZJ) throw new TypeError("Object expected.");
        var eJ, sJ;
        if (cJ) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          eJ = ZJ[Symbol.asyncDispose]
        }
        if (void 0 === eJ) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          eJ = ZJ[Symbol.dispose], cJ && (sJ = eJ)
        }
        if ("function" !== typeof eJ) throw new TypeError("Object not disposable.");
        sJ && (eJ = function() {
          try {
            sJ.call(this)
          } catch (JJ) {
            return Promise.reject(JJ)
          }
        }), JJ.stack.push({
          value: ZJ,
          dispose: eJ,
          async: cJ
        })
      } else cJ && JJ.stack.push({
        async: !0
      });
      return ZJ
    }
    var YJ = "function" === typeof SuppressedError ? SuppressedError : function(JJ, ZJ, cJ) {
      var eJ = new Error(cJ);
      return eJ.name = "SuppressedError", eJ.error = JJ, eJ.suppressed = ZJ, eJ
    };

    function uJ(JJ) {
      function ZJ(ZJ) {
        JJ.error = JJ.hasError ? new YJ(ZJ, JJ.error, "An error was suppressed during disposal.") : ZJ, JJ.hasError = !0
      }
      var cJ, eJ = 0;
      return function sJ() {
        for (; cJ = JJ.stack.pop();) try {
          if (!cJ.async && 1 === eJ) return eJ = 0, JJ.stack.push(cJ), Promise.resolve().then(sJ);
          if (cJ.dispose) {
            var nJ = cJ.dispose.call(cJ.value);
            if (cJ.async) return eJ |= 2, Promise.resolve(nJ).then(sJ, (function(JJ) {
              return ZJ(JJ), sJ()
            }))
          } else eJ |= 1
        } catch (WJ) {
          ZJ(WJ)
        }
        if (1 === eJ) return JJ.hasError ? Promise.reject(JJ.error) : Promise.resolve();
        if (JJ.hasError) throw JJ.error
      }()
    }

    function OJ(JJ, ZJ) {
      return "string" === typeof JJ && /^\.\.?\//.test(JJ) ? JJ.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(JJ, cJ, eJ, sJ, nJ) {
        return cJ ? ZJ ? ".jsx" : ".js" : !eJ || sJ && nJ ? eJ + sJ + "." + nJ.toLowerCase() + "js" : JJ
      })) : JJ
    }
    const KJ = {
      __extends: sJ,
      __assign: nJ,
      __rest: WJ,
      __decorate: PJ,
      __param: xJ,
      __esDecorate: FJ,
      __runInitializers: iJ,
      __propKey: hJ,
      __setFunctionName: SJ,
      __metadata: RJ,
      __awaiter: CJ,
      __generator: tJ,
      __createBinding: gJ,
      __exportStar: pJ,
      __values: qJ,
      __read: jJ,
      __spread: IJ,
      __spreadArrays: wJ,
      __spreadArray: LJ,
      __await: AJ,
      __asyncGenerator: bJ,
      __asyncDelegator: EJ,
      __asyncValues: HJ,
      __makeTemplateObject: aJ,
      __importStar: QJ,
      __importDefault: VJ,
      __classPrivateFieldGet: GJ,
      __classPrivateFieldSet: kJ,
      __classPrivateFieldIn: dJ,
      __addDisposableResource: MJ,
      __disposeResources: uJ,
      __rewriteRelativeImportExtension: OJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);