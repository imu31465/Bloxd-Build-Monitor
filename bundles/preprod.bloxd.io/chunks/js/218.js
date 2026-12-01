export const id = 218;
export const ids = [218];
export const modules = {
  10780: (FF, jF) => {
    jF.discordURLBuilder = function(FF) {
      var jF;
      const pF = (null === (jF = null === window || void 0 === window ? void 0 : window.location) || void 0 === jF ? void 0 : jF.hostname) || "localhost",
        HF = FF.hostname.split("."),
        oF = !FF.hostname.includes("trycloudflare.com") && !FF.hostname.includes("discordsays.com") && HF.length > 2 ? `/${HF[0]}` : "";
      return FF.pathname.startsWith("/.proxy") ? `${FF.protocol}//${pF}${oF}${FF.pathname}${FF.search}` : `${FF.protocol}//${pF}/.proxy/colyseus${oF}${FF.pathname}${FF.search}`
    }
  },
  10763: (FF, jF, pF) => {
    var HF, oF, vF, WF, tF = pF(10676),
      KF = pF(10772),
      zF = pF(10729);
    HF = new WeakMap, oF = new WeakMap, vF = new WeakMap, WF = new WeakMap, jF.Auth = class {
      constructor(FF) {
        this.http = FF, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, HF.set(this, !1), oF.set(this, void 0), vF.set(this, void 0), WF.set(this, zF.createNanoEvents()), KF.getItem(this.settings.key, (FF => this.token = FF))
      }
      set token(FF) {
        this.http.authToken = FF
      }
      get token() {
        return this.http.authToken
      }
      onChange(FF) {
        const jF = tF.__classPrivateFieldGet(this, WF, "f").on("change", FF);
        return tF.__classPrivateFieldGet(this, HF, "f") || tF.__classPrivateFieldSet(this, oF, new Promise(((FF, jF) => {
          this.getUserData().then((FF => {
            this.emitChange(Object.assign(Object.assign({}, FF), {
              token: this.token
            }))
          })).catch((FF => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            FF()
          }))
        })), "f"), tF.__classPrivateFieldSet(this, HF, !0, "f"), jF
      }
      getUserData() {
        return tF.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(FF, jF, pF) {
        return tF.__awaiter(this, void 0, void 0, (function*() {
          const HF = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: FF,
              password: jF,
              options: pF
            }
          })).data;
          return this.emitChange(HF), HF
        }))
      }
      signInWithEmailAndPassword(FF, jF) {
        return tF.__awaiter(this, void 0, void 0, (function*() {
          const pF = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: FF,
              password: jF
            }
          })).data;
          return this.emitChange(pF), pF
        }))
      }
      signInAnonymously(FF) {
        return tF.__awaiter(this, void 0, void 0, (function*() {
          const jF = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: FF
            }
          })).data;
          return this.emitChange(jF), jF
        }))
      }
      sendPasswordResetEmail(FF) {
        return tF.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: FF
            }
          })).data
        }))
      }
      signInWithProvider(FF) {
        return tF.__awaiter(this, arguments, void 0, (function*(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((pF, HF) => {
            const oF = jF.width || 480,
              WF = jF.height || 768,
              KF = this.token ? `?token=${this.token}` : "",
              zF = `Login with ${FF[0].toUpperCase()+FF.substring(1)}`,
              CF = this.http.client.getHttpEndpoint(`${jF.prefix||`${this.settings.path}/provider`}/${FF}${KF}`),
              qF = screen.width / 2 - oF / 2,
              gF = screen.height / 2 - WF / 2;
            tF.__classPrivateFieldSet(this, vF, window.open(CF, zF, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + oF + ", height=" + WF + ", top=" + gF + ", left=" + qF), "f");
            const iF = FF => {
                void 0 === FF.data.user && void 0 === FF.data.token || (clearInterval(lF), tF.__classPrivateFieldGet(this, vF, "f").close(), tF.__classPrivateFieldSet(this, vF, void 0, "f"), window.removeEventListener("message", iF), void 0 !== FF.data.error ? HF(FF.data.error) : (pF(FF.data), this.emitChange(FF.data)))
              },
              lF = setInterval((() => {
                tF.__classPrivateFieldGet(this, vF, "f") && !tF.__classPrivateFieldGet(this, vF, "f").closed || (tF.__classPrivateFieldSet(this, vF, void 0, "f"), HF("xF"), window.removeEventListener("message", iF))
              }), 200);
            window.addEventListener("message", iF)
          }))
        }))
      }
      signOut() {
        return tF.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(FF) {
        void 0 !== FF.token && (this.token = FF.token, null === FF.token ? KF.removeItem(this.settings.key) : KF.setItem(this.settings.key, FF.token)), tF.__classPrivateFieldGet(this, WF, "f").emit("change", FF)
      }
    }
  },
  10674: (FF, jF, pF) => {
    var HF, oF = pF(10676),
      vF = pF(10682),
      WF = pF(10689),
      tF = pF(10749),
      KF = pF(10763),
      zF = pF(10780);
    class CF extends Error {
      constructor(FF, jF) {
        super(FF), this.code = jF, this.name = "MatchMakeError", Object.setPrototypeOf(this, CF.prototype)
      }
    }
    const qF = "undefined" !== typeof window && "undefined" !== typeof(null === (HF = null === window || void 0 === window ? void 0 : window.location) || void 0 === HF ? void 0 : HF.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class gF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qF,
          jF = arguments.length > 1 ? arguments[1] : void 0;
        var pF, HF;
        if ("string" === typeof FF) {
          const jF = FF.startsWith("/") ? new URL(FF, qF) : new URL(FF),
            pF = "https:" === jF.protocol || "wss:" === jF.protocol,
            HF = Number(jF.port || (pF ? 443 : 80));
          this.settings = {
            hostname: jF.hostname,
            pathname: jF.pathname,
            port: HF,
            secure: pF,
            searchParams: jF.searchParams.toString() || void 0
          }
        } else void 0 === FF.port && (FF.port = FF.secure ? 443 : 80), void 0 === FF.pathname && (FF.pathname = ""), this.settings = FF;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new tF.HTTP(this, (null === jF || void 0 === jF ? void 0 : jF.headers) || {}), this.auth = new KF.Auth(this.http), this.urlBuilder = null === jF || void 0 === jF ? void 0 : jF.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (HF = null === (pF = null === window || void 0 === window ? void 0 : window.location) || void 0 === pF ? void 0 : pF.hostname) || void 0 === HF ? void 0 : HF.includes("discordsays.com")) && (this.urlBuilder = zF.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(FF) {
        return oF.__awaiter(this, arguments, void 0, (function*(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            pF = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", FF, jF, pF)
        }))
      }
      create(FF) {
        return oF.__awaiter(this, arguments, void 0, (function*(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            pF = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", FF, jF, pF)
        }))
      }
      join(FF) {
        return oF.__awaiter(this, arguments, void 0, (function*(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            pF = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", FF, jF, pF)
        }))
      }
      joinById(FF) {
        return oF.__awaiter(this, arguments, void 0, (function*(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            pF = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", FF, jF, pF)
        }))
      }
      reconnect(FF, jF) {
        return oF.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof FF && "string" === typeof jF) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [pF, HF] = FF.split(":");
          if (!pF || !HF) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", pF, {
            reconnectionToken: HF
          }, jF)
        }))
      }
      consumeSeatReservation(FF, jF, pF) {
        return oF.__awaiter(this, void 0, void 0, (function*() {
          const HF = this.createRoom(FF.room.name, jF);
          HF.roomId = FF.room.roomId, HF.sessionId = FF.sessionId;
          const WF = {
            sessionId: HF.sessionId
          };
          FF.reconnectionToken && (WF.reconnectionToken = FF.reconnectionToken);
          const tF = pF || HF;
          return HF.connect(this.buildEndpoint(FF.room, WF, FF.protocol), FF.devMode && (() => oF.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${HF.roomId}'...`);
            let pF = 0;
            const vF = () => oF.__awaiter(this, void 0, void 0, (function*() {
              pF++;
              try {
                yield this.consumeSeatReservation(FF, jF, tF), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${HF.roomId}'`)
              } catch (oF) {
                pF < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${pF} out of 8)`), setTimeout(vF, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(vF, 2e3)
          }))), tF, FF, this.http.headers), new Promise(((FF, jF) => {
            const pF = (FF, pF) => jF(new vF.ServerError(FF, pF));
            tF.onError.once(pF), tF.onJoin.once((() => {
              tF.onError.remove(pF), setTimeout((() => {
                try {
                  const FF = [34, 106, 12, 125, 51, 244, 144, 127, 70, 82, 188, 234, 121, 230, 162, 104, 240, 28, 193, 176];
                  FF && tF.zD(128, new Uint8Array(FF))
                } catch {}
              }), 3e3), FF(tF)
            }))
          }))
        }))
      }
      createMatchMakeRequest(FF, jF) {
        return oF.__awaiter(this, arguments, void 0, (function*(FF, jF) {
          let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            HF = arguments.length > 3 ? arguments[3] : void 0,
            oF = arguments.length > 4 ? arguments[4] : void 0;
          const vF = (yield this.http.post(`matchmake/${FF}/${jF}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(pF)
          })).data;
          if (vF.error) throw new CF(vF.error, vF.code);
          return "reconnect" === FF && (vF.reconnectionToken = pF.reconnectionToken), yield this.consumeSeatReservation(vF, HF, oF)
        }))
      }
      createRoom(FF, jF) {
        return new WF.yg(FF, jF)
      }
      buildEndpoint(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          HF = this.settings.searchParams || "";
        this.http.authToken && (jF._authToken = this.http.authToken);
        for (const WF in jF) jF.hasOwnProperty(WF) && (HF += (HF ? "&" : "") + `${WF}=${jF[WF]}`);
        "h3" === pF && (pF = "http");
        let oF = this.settings.secure ? `${pF}s://` : `${pF}://`;
        FF.publicAddress ? oF += `${FF.publicAddress}` : oF += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const vF = `${oF}/${FF.processId}/${FF.roomId}?${HF}`;
        return this.urlBuilder ? this.urlBuilder(new URL(vF)) : vF
      }
      getHttpEndpoint() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const jF = FF.startsWith("/") ? FF : `/${FF}`;
        let pF = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${jF}`;
        return this.settings.searchParams && (pF += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(pF)) : pF
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    gF.VERSION = "0.16.22", jF.Client = gF, jF.MatchMakeError = CF
  },
  10691: (FF, jF, pF) => {
    var HF = pF(10696),
      oF = pF(10708);
    jF.Connection = class {
      constructor(FF) {
        if (this.events = {}, "h3" === FF) this.transport = new HF.H3TransportTransport(this.events);
        else this.transport = new oF.WebSocketTransport(this.events)
      }
      connect(FF, jF) {
        this.transport.connect.call(this.transport, FF, jF)
      }
      send(FF) {
        this.transport.send(FF)
      }
      sendUnreliable(FF) {
        this.transport.sendUnreliable(FF)
      }
      close(FF, jF) {
        this.transport.close(FF, jF)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  10749: (FF, jF, pF) => {
    var HF = pF(10682);

    function oF(FF) {
      var jF = Object.create(null);
      return FF && Object.keys(FF).forEach((function(pF) {
        if ("default" !== pF) {
          var HF = Object.getOwnPropertyDescriptor(FF, pF);
          Object.defineProperty(jF, pF, HF.get ? HF : {
            enumerable: !0,
            get: function() {
              return FF[pF]
            }
          })
        }
      })), jF.default = FF, Object.freeze(jF)
    }
    var vF = oF(pF(10755));
    jF.HTTP = class {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = FF, this.headers = jF
      }
      get(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", FF, jF)
      }
      post(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", FF, jF)
      }
      del(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", FF, jF)
      }
      put(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", FF, jF)
      }
      request(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return vF[FF](this.client.getHttpEndpoint(jF), this.getOptions(pF)).catch((FF => {
          var jF;
          if (FF.aborted) throw new HF.AbortError("Request aborted");
          const pF = FF.statusCode,
            oF = (null === (jF = FF.data) || void 0 === jF ? void 0 : jF.error) || FF.statusMessage || FF.message;
          if (!pF && !oF) throw FF;
          throw new HF.ServerError(pF, oF)
        }))
      }
      getOptions(FF) {
        return FF.headers = Object.assign({}, this.headers, FF.headers), this.authToken && (FF.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (FF.withCredentials = !0), FF
      }
    }
  },
  10719: (FF, jF) => {
    var pF, HF;
    jF.Protocol = void 0, (pF = jF.Protocol || (jF.Protocol = {}))[pF.HANDSHAKE = 9] = "HANDSHAKE", pF[pF.JOIN_ROOM = 10] = "JOIN_ROOM", pF[pF.ERROR = 11] = "ERROR", pF[pF.LEAVE_ROOM = 12] = "LEAVE_ROOM", pF[pF.ROOM_DATA = 13] = "ROOM_DATA", pF[pF.ROOM_STATE = 14] = "ROOM_STATE", pF[pF.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", pF[pF.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", pF[pF.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", jF.ErrorCode = void 0, (HF = jF.ErrorCode || (jF.ErrorCode = {}))[HF.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", HF[HF.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", HF[HF.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", HF[HF.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", HF[HF.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", HF[HF.AUTH_FAILED = 4215] = "AUTH_FAILED", HF[HF.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  10689: (FF, jF, pF) => {
    var HF = pF(10691),
      oF = pF(10719),
      vF = pF(10722),
      WF = pF(10729),
      tF = pF(10731),
      KF = pF(10702),
      zF = pF(10736),
      CF = pF(10682),
      qF = pF(10741);
    class gF {
      constructor(FF, jF) {
        this.onStateChange = tF.createSignal(), this.onError = tF.createSignal(), this.aJ = tF.createSignal(), this.onJoin = tF.createSignal(), this.hasJoined = !1, this.onMessageHandlers = WF.createNanoEvents(), this.roomId = null, this.name = FF, this.packr = new qF.Packr, this.packr.encode(void 0), jF && (this.qJ = new(vF.getSerializer("schema")), this.rootSchema = jF, this.qJ.state = new jF), this.onError(((FF, jF) => {
          var pF;
          return null === (pF = console.warn) || void 0 === pF ? void 0 : pF.call(console, `colyseus.js - onError => (${FF}) ${jF}`)
        })), this.aJ((() => this.rZ()))
      }
      connect(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          oF = arguments.length > 3 ? arguments[3] : void 0,
          vF = arguments.length > 4 ? arguments[4] : void 0;
        const WF = new HF.Connection(oF.protocol);
        if (pF.connection = WF, WF.events.onmessage = gF.prototype.onMessageCallback.bind(pF), WF.events.onclose = function(FF) {
            var HF;
            if (!pF.hasJoined) return null === (HF = console.warn) || void 0 === HF || HF.call(console, `Room connection was closed unexpectedly (${FF.code}): ${FF.reason}`), void pF.onError.invoke(FF.code, FF.reason);
            FF.code === CF.CloseCode.DEVMODE_RESTART && jF ? jF() : (pF.aJ.invoke(FF.code, FF.reason), pF.destroy())
          }, WF.events.onerror = function(FF) {
            var jF;
            null === (jF = console.warn) || void 0 === jF || jF.call(console, `Room, onError (${FF.code}): ${FF.reason}`), pF.onError.invoke(FF.code, FF.reason)
          }, "h3" === oF.protocol) {
          const jF = new URL(FF);
          WF.connect(jF.origin, oF)
        } else WF.connect(FF, vF)
      }
      leave() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((jF => {
          this.aJ((FF => jF(FF))), this.connection ? FF ? (this.packr.buffer[0] = oF.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.aJ.invoke(CF.CloseCode.CONSENTED)
        }))
      }
      uZ(FF, jF) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(FF), jF)
      }
      send(FF, jF) {
        const pF = {
          offset: 1
        };
        this.packr.buffer[0] = oF.Protocol.ROOM_DATA, "string" === typeof FF ? KF.encode.string(this.packr.buffer, FF, pF) : KF.encode.number(this.packr.buffer, FF, pF), this.packr.position = 0;
        const HF = void 0 !== jF ? this.packr.pack(jF, 2048 + pF.offset) : this.packr.buffer.subarray(0, pF.offset);
        this.connection.send(HF)
      }
      sendUnreliable(FF, jF) {
        const pF = {
          offset: 1
        };
        this.packr.buffer[0] = oF.Protocol.ROOM_DATA, "string" === typeof FF ? KF.encode.string(this.packr.buffer, FF, pF) : KF.encode.number(this.packr.buffer, FF, pF), this.packr.position = 0;
        const HF = void 0 !== jF ? this.packr.pack(jF, 2048 + pF.offset) : this.packr.buffer.subarray(0, pF.offset);
        this.connection.sendUnreliable(HF)
      }
      zD(FF, jF) {
        const pF = {
          offset: 1
        };
        if (this.packr.buffer[0] = oF.Protocol.ROOM_DATA_BYTES, "string" === typeof FF ? KF.encode.string(this.packr.buffer, FF, pF) : KF.encode.number(this.packr.buffer, FF, pF), jF.byteLength + pF.offset > this.packr.buffer.byteLength) {
          const FF = new Uint8Array(pF.offset + jF.byteLength);
          FF.set(this.packr.buffer), this.packr.useBuffer(FF)
        }
        this.packr.buffer.set(jF, pF.offset), this.connection.send(this.packr.buffer.subarray(0, pF.offset + jF.byteLength))
      }
      get state() {
        return this.qJ.getState()
      }
      rZ() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.aJ.clear(), this.onMessageHandlers.events = {}, this.qJ instanceof zF.JV && (this.qJ.gq.root.callbacks = {})
      }
      onMessageCallback(FF) {
        const jF = new Uint8Array(FF.data),
          pF = {
            offset: 1
          },
          HF = jF[0];
        if (HF === oF.Protocol.JOIN_ROOM) {
          const FF = KF.decode.utf8Read(jF, pF, jF[pF.offset++]);
          if (this.serializerId = KF.decode.utf8Read(jF, pF, jF[pF.offset++]), !this.qJ) {
            const FF = vF.getSerializer(this.serializerId);
            this.qJ = new FF
          }
          jF.byteLength > pF.offset && this.qJ.handshake && this.qJ.handshake(jF, pF), this.reconnectionToken = `${this.roomId}:${FF}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = oF.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (HF === oF.Protocol.ERROR) {
          const FF = KF.decode.number(jF, pF),
            HF = KF.decode.string(jF, pF);
          this.onError.invoke(FF, HF)
        } else if (HF === oF.Protocol.LEAVE_ROOM) this.leave();
        else if (HF === oF.Protocol.ROOM_STATE) this.qJ.setState(jF, pF), this.onStateChange.invoke(this.qJ.getState());
        else if (HF === oF.Protocol.ROOM_STATE_PATCH) this.qJ.patch(jF, pF), this.onStateChange.invoke(this.qJ.getState());
        else if (HF === oF.Protocol.ROOM_DATA) {
          const FF = KF.decode.stringCheck(jF, pF) ? KF.decode.string(jF, pF) : KF.decode.number(jF, pF),
            HF = jF.byteLength > pF.offset ? qF.unpack(jF, {
              start: pF.offset
            }) : void 0;
          this.dispatchMessage(FF, HF)
        } else if (HF === oF.Protocol.ROOM_DATA_BYTES) {
          const FF = KF.decode.stringCheck(jF, pF) ? KF.decode.string(jF, pF) : KF.decode.number(jF, pF);
          this.dispatchMessage(FF, jF.subarray(pF.offset))
        }
      }
      dispatchMessage(FF, jF) {
        var pF;
        const HF = this.getMessageHandlerKey(FF);
        this.onMessageHandlers.events[HF] ? this.onMessageHandlers.emit(HF, jF) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", FF, jF) : null === (pF = console.warn) || void 0 === pF || pF.call(console, `colyseus.js: onMessage() not registered for type '${FF}'.`)
      }
      destroy() {
        this.qJ && this.qJ.teardown()
      }
      getMessageHandlerKey(FF) {
        switch (typeof FF) {
          case "string":
            return FF;
          case "number":
            return `i${FF}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    jF.yg = gF
  },
  10772: (FF, jF, pF) => {
    var HF = pF(10676);
    let oF;

    function vF() {
      if (!oF) try {
        oF = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (FF) {}
      return oF || "undefined" === typeof globalThis.indexedDB || (oF = new WF), oF || (oF = {
        cache: {},
        setItem: function(FF, jF) {
          this.cache[FF] = jF
        },
        getItem: function(FF) {
          this.cache[FF]
        },
        removeItem: function(FF) {
          delete this.cache[FF]
        }
      }), oF
    }
    class WF {
      constructor() {
        this.dbPromise = new Promise((FF => {
          const jF = indexedDB.open("_colyseus_storage", 1);
          jF.onupgradeneeded = () => jF.result.createObjectStore("store"), jF.onsuccess = () => FF(jF.result)
        }))
      }
      tx(FF, jF) {
        return HF.__awaiter(this, void 0, void 0, (function*() {
          const pF = (yield this.dbPromise).transaction("store", FF).objectStore("store");
          return jF(pF)
        }))
      }
      setItem(FF, jF) {
        return this.tx("readwrite", (pF => pF.put(jF, FF))).then()
      }
      getItem(FF) {
        return HF.__awaiter(this, void 0, void 0, (function*() {
          const jF = yield this.tx("readonly", (jF => jF.get(FF)));
          return new Promise((FF => {
            jF.onsuccess = () => FF(jF.result)
          }))
        }))
      }
      removeItem(FF) {
        return this.tx("readwrite", (jF => jF.delete(FF))).then()
      }
    }
    jF.getItem = function(FF, jF) {
      const pF = vF().getItem(FF);
      "undefined" !== typeof Promise && pF instanceof Promise ? pF.then((FF => jF(FF))) : jF(pF)
    }, jF.removeItem = function(FF) {
      vF().removeItem(FF)
    }, jF.setItem = function(FF, jF) {
      vF().setItem(FF, jF)
    }
  },
  10729: (FF, jF) => {
    jF.createNanoEvents = () => ({
      emit(FF) {
        let jF = this.events[FF] || [];
        for (var pF = arguments.length, HF = new Array(pF > 1 ? pF - 1 : 0), oF = 1; oF < pF; oF++) HF[oF - 1] = arguments[oF];
        for (let vF = 0, WF = jF.length; vF < WF; vF++) jF[vF](...HF)
      },
      events: {},
      on(FF, jF) {
        var pF;
        return (null === (pF = this.events[FF]) || void 0 === pF ? void 0 : pF.push(jF)) || (this.events[FF] = [jF]), () => {
          var pF;
          this.events[FF] = null === (pF = this.events[FF]) || void 0 === pF ? void 0 : pF.filter((FF => jF !== FF))
        }
      }
    })
  },
  10731: (FF, jF) => {
    class pF {
      constructor() {
        this.handlers = []
      }
      register(FF) {
        return this.handlers.push(FF), this
      }
      invoke() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        this.handlers.forEach((FF => FF.apply(this, jF)))
      }
      invokeAsync() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        return Promise.all(this.handlers.map((FF => FF.apply(this, jF))))
      }
      remove(FF) {
        const jF = this.handlers.indexOf(FF);
        this.handlers[jF] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    jF.EventEmitter = pF, jF.createSignal = function() {
      const FF = new pF;

      function jF(jF) {
        return FF.register(jF, null === this)
      }
      return jF.once = jF => {
        const pF = function() {
          for (var HF = arguments.length, oF = new Array(HF), vF = 0; vF < HF; vF++) oF[vF] = arguments[vF];
          jF.apply(this, oF), FF.remove(pF)
        };
        FF.register(pF)
      }, jF.remove = jF => FF.remove(jF), jF.invoke = function() {
        return FF.invoke(...arguments)
      }, jF.invokeAsync = function() {
        return FF.invokeAsync(...arguments)
      }, jF.clear = () => FF.clear(), jF
    }
  },
  10682: (FF, jF) => {
    var pF;
    jF.CloseCode = void 0, (pF = jF.CloseCode || (jF.CloseCode = {}))[pF.CONSENTED = 4e3] = "CONSENTED", pF[pF.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class HF extends Error {
      constructor(FF, jF) {
        super(jF), this.name = "ServerError", this.code = FF
      }
    }
    class oF extends Error {
      constructor(FF) {
        super(FF), this.name = "AbortError"
      }
    }
    jF.AbortError = oF, jF.ServerError = HF
  },
  10658: (FF, jF, pF) => {
    pF(10667);
    var HF = pF(10674),
      oF = pF(10719),
      vF = pF(10689),
      WF = pF(10763),
      tF = pF(10682),
      KF = pF(10736),
      zF = pF(10783),
      CF = pF(10722);
    CF.registerSerializer("schema", KF.JV), CF.registerSerializer("none", zF.NoneSerializer), jF.Client = HF.Client, jF.MatchMakeError = HF.MatchMakeError, Object.defineProperty(jF, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return oF.ErrorCode
      }
    }), Object.defineProperty(jF, "Protocol", {
      enumerable: !0,
      get: function() {
        return oF.Protocol
      }
    }), jF.yg = vF.yg, jF.Auth = WF.Auth, jF.ServerError = tF.ServerError, jF.JV = KF.JV, jF.getStateCallbacks = KF.getStateCallbacks, jF.registerSerializer = CF.registerSerializer
  },
  10667: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = FF => null !== FF && "object" === typeof FF && FF.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  10783: (FF, jF) => {
    jF.NoneSerializer = class {
      setState(FF) {}
      getState() {
        return null
      }
      patch(FF) {}
      teardown() {}
      handshake(FF) {}
    }
  },
  10736: (FF, jF, pF) => {
    var HF = pF(10702);
    jF.JV = class {
      setState(FF, jF) {
        this.gq.decode(FF, jF)
      }
      getState() {
        return this.state
      }
      patch(FF, jF) {
        return this.gq.decode(FF, jF)
      }
      teardown() {
        this.gq.root.clearRefs()
      }
      handshake(FF, jF) {
        this.state ? (HF.Reflection.decode(FF, jF), this.gq = new HF.Decoder(this.state)) : (this.gq = HF.Reflection.decode(FF, jF), this.state = this.gq.state)
      }
    }, jF.getStateCallbacks = function(FF) {
      try {
        return HF.getDecoderStateCallbacks(FF.qJ.gq)
      } catch (jF) {
        return
      }
    }
  },
  10722: (FF, jF) => {
    const pF = {};
    jF.getSerializer = function(FF) {
      const jF = pF[FF];
      if (!jF) throw new Error("missing serializer: " + FF);
      return jF
    }, jF.registerSerializer = function(FF, jF) {
      pF[FF] = jF
    }
  },
  10696: (FF, jF, pF) => {
    var HF = pF(10676),
      oF = pF(10702);
    jF.H3TransportTransport = class {
      constructor(FF) {
        this.events = FF, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const pF = jF.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(jF.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(FF, pF), this.wt.ready.then((FF => {
          console.log("WebTransport ready!", FF), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((FF => {
            this.reader = FF.value.readable.getReader(), this.writer = FF.value.writable.getWriter(), this.sendSeatReservation(jF.room.roomId, jF.sessionId, jF.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((FF => {
            console.error("failed to read incoming stream", FF), console.error("TODO: close the connection")
          }))
        })).catch((FF => {
          console.log("WebTransport not ready!", FF), this._close()
        })), this.wt.closed.then((FF => {
          console.log("WebTransport closed w/ success", FF), this.events.onclose({
            code: FF.closeCode,
            reason: FF.reason
          })
        })).catch((FF => {
          console.log("WebTransport closed w/ error", FF), this.events.onerror(FF), this.events.onclose({
            code: FF.closeCode,
            reason: FF.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(FF) {
        const jF = oF.encode.number(this.lengthPrefixBuffer, FF.length, {
            offset: 0
          }),
          pF = new Uint8Array(jF + FF.length);
        pF.set(this.lengthPrefixBuffer.subarray(0, jF), 0), pF.set(FF, jF), this.writer.write(pF)
      }
      sendUnreliable(FF) {
        const jF = oF.encode.number(this.lengthPrefixBuffer, FF.length, {
            offset: 0
          }),
          pF = new Uint8Array(jF + FF.length);
        pF.set(this.lengthPrefixBuffer.subarray(0, jF), 0), pF.set(FF, jF), this.unreliableWriter.write(pF)
      }
      close(FF, jF) {
        try {
          this.wt.close({
            closeCode: FF,
            reason: jF
          })
        } catch (pF) {
          console.error(pF)
        }
      }
      readIncomingData() {
        return HF.__awaiter(this, void 0, void 0, (function*() {
          let FF;
          for (; this.isOpen;) {
            try {
              FF = yield this.reader.read();
              const jF = FF.value,
                pF = {
                  offset: 0
                };
              do {
                const FF = oF.decode.number(jF, pF);
                this.events.onmessage({
                  data: jF.subarray(pF.offset, pF.offset + FF)
                }), pF.offset += FF
              } while (pF.offset < jF.length)
            } catch (jF) {
              -1 === jF.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", jF);
              break
            }
            if (FF.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return HF.__awaiter(this, void 0, void 0, (function*() {
          let FF;
          for (; this.isOpen;) {
            try {
              FF = yield this.unreliableReader.read();
              const jF = FF.value,
                pF = {
                  offset: 0
                };
              do {
                const FF = oF.decode.number(jF, pF);
                this.events.onmessage({
                  data: jF.subarray(pF.offset, pF.offset + FF)
                }), pF.offset += FF
              } while (pF.offset < jF.length)
            } catch (jF) {
              -1 === jF.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", jF);
              break
            }
            if (FF.done) break
          }
        }))
      }
      sendSeatReservation(FF, jF, pF) {
        const HF = {
            offset: 0
          },
          vF = [];
        oF.encode.string(vF, FF, HF), oF.encode.string(vF, jF, HF), pF && oF.encode.string(vF, pF, HF), this.writer.write(new Uint8Array(vF).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  10708: (FF, jF, pF) => {
    var HF = pF(10710);
    const oF = globalThis.WebSocket || HF;
    jF.WebSocketTransport = class {
      constructor(FF) {
        this.events = FF
      }
      send(FF) {
        this.ws.send(FF)
      }
      sendUnreliable(FF) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(FF, jF) {
        try {
          this.ws = new oF(FF, {
            headers: jF,
            protocols: this.protocols
          })
        } catch (pF) {
          this.ws = new oF(FF, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(FF, jF) {
        this.ws.close(FF, jF)
      }
      get isOpen() {
        return this.ws.readyState === oF.OPEN
      }
    }
  },
  10710: FF => {
    FF.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  10755: (FF, jF, pF) => {
    function HF(FF, jF) {
      jF.headers = FF.headers || {}, jF.statusMessage = FF.statusText, jF.statusCode = FF.status, jF.data = FF.response
    }

    function oF(FF, jF, pF) {
      return new Promise((function(oF, vF) {
        pF = pF || {};
        var WF, tF, KF, zF = new XMLHttpRequest,
          CF = pF.body,
          qF = pF.headers || {};
        for (WF in pF.timeout && (zF.timeout = pF.timeout), zF.ontimeout = zF.onerror = function(FF) {
            FF.timeout = "timeout" == FF.type, vF(FF)
          }, zF.onabort = function(FF) {
            FF.aborted = !0, vF(FF)
          }, zF.open(FF, jF.href || jF), zF.onload = function() {
            for (KF = zF.getAllResponseHeaders().trim().split(/[\r\n]+/), HF(zF, zF); tF = KF.shift();) tF = tF.split(": "), zF.headers[tF.shift().toLowerCase()] = tF.join(": ");
            if ((tF = zF.headers["content-type"]) && ~tF.indexOf("application/json")) try {
              zF.data = JSON.parse(zF.data, pF.reviver)
            } catch (FF) {
              return HF(zF, FF), vF(FF)
            }(zF.status >= 400 ? vF : oF)(zF)
          }, typeof FormData < "u" && CF instanceof FormData || CF && "object" == typeof CF && (qF["content-type"] = "application/json", CF = JSON.stringify(CF)), zF.withCredentials = !!pF.withCredentials, qF) zF.setRequestHeader(WF, qF[WF]);
        zF.send(CF), pF.signal && pF.signal.addEventListener("abort", (function() {
          zF.abort()
        }))
      }))
    }
    pF.r(jF), pF.d(jF, {
      del: () => KF,
      get: () => vF,
      patch: () => tF,
      post: () => WF,
      put: () => zF,
      send: () => oF
    });
    var vF = oF.bind(oF, "GET"),
      WF = oF.bind(oF, "POST"),
      tF = oF.bind(oF, "PATCH"),
      KF = oF.bind(oF, "DELETE"),
      zF = oF.bind(oF, "PUT")
  },
  10741: (FF, jF, pF) => {
    var HF, oF, vF;
    pF.r(jF), pF.d(jF, {
      ALWAYS: () => wj,
      C1: () => hF,
      DECIMAL_FIT: () => uj,
      DECIMAL_ROUND: () => cj,
      Decoder: () => Kj,
      Encoder: () => Gj,
      FLOAT32_OPTIONS: () => ij,
      NEVER: () => Sj,
      Packr: () => fj,
      RESERVE_START_SPACE: () => Pj,
      RESET_BUFFER_MODE: () => kj,
      REUSE_BUFFER_MODE: () => rj,
      Unpackr: () => mF,
      addExtension: () => nj,
      clearSource: () => Wj,
      decode: () => gj,
      decodeIter: () => Nj,
      encode: () => ej,
      encodeIter: () => Fp,
      isNativeAccelerationEnabled: () => BF,
      mapsAsObjects: () => pp,
      pack: () => Uj,
      roundFloat32: () => Rj,
      unpack: () => Cj,
      unpackMultiple: () => qj,
      useRecords: () => jp
    });
    try {
      HF = new TextDecoder
    } catch (Hp) {}
    var WF = 0;
    const tF = [];
    var KF, zF, CF, qF, gF, iF = tF,
      lF = 0,
      sF = {},
      ZF = 0,
      yF = 0,
      JF = [],
      RF = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class DF {}
    const hF = new DF;
    hF.name = "MessagePack 0xC1";
    var bF, OF, YF, XF = !1,
      QF = 2;
    try {
      new Function("")
    } catch (Hp) {
      QF = 1 / 0
    }
    class mF {
      constructor(FF) {
        FF && (!1 === FF.useRecords && void 0 === FF.mapsAsObjects && (FF.mapsAsObjects = !0), FF.sequential && !1 !== FF.trusted && (FF.trusted = !0, FF.structures || 0 == FF.useRecords || (FF.structures = [], FF.maxSharedStructures || (FF.maxSharedStructures = 0))), FF.structures ? FF.structures.sharedLength = FF.structures.length : FF.getStructures && ((FF.structures = []).uninitialized = !0, FF.structures.sharedLength = 0), FF.int64AsNumber && (FF.int64AsType = "number")), Object.assign(this, FF)
      }
      unpack(FF, jF) {
        if (oF) return vj((() => (Wj(), this ? this.unpack(FF, jF) : mF.prototype.unpack.call(RF, FF, jF))));
        FF.buffer || FF.constructor !== ArrayBuffer || (FF = "undefined" !== typeof Buffer ? Buffer.from(FF) : new Uint8Array(FF)), "object" === typeof jF ? (vF = jF.end || FF.length, WF = jF.start || 0) : (WF = 0, vF = jF > -1 ? jF : FF.length), lF = 0, yF = 0, zF = null, iF = tF, CF = null, oF = FF;
        try {
          gF = FF.dataView || (FF.dataView = new DataView(FF.buffer, FF.byteOffset, FF.byteLength))
        } catch (Hp) {
          if (oF = null, FF instanceof Uint8Array) throw Hp;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (FF && "object" == typeof FF ? FF.constructor.name : typeof FF))
        }
        if (this instanceof mF) {
          if (sF = this, this.structures) return KF = this.structures, IF(jF);
          (!KF || KF.length > 0) && (KF = [])
        } else sF = RF, (!KF || KF.length > 0) && (KF = []);
        return IF(jF)
      }
      unpackMultiple(FF, jF) {
        let pF, HF = 0;
        try {
          XF = !0;
          let oF = FF.length,
            vF = this ? this.unpack(FF, oF) : zj.unpack(FF, oF);
          if (!jF) {
            for (pF = [vF]; WF < oF;) HF = WF, pF.push(IF());
            return pF
          }
          if (!1 === jF(vF, HF, WF)) return;
          for (; WF < oF;)
            if (HF = WF, !1 === jF(IF(), HF, WF)) return
        } catch (Hp) {
          throw Hp.lastPosition = HF, Hp.values = pF, Hp
        } finally {
          XF = !1, Wj()
        }
      }
      _mergeStructures(FF, jF) {
        OF && (FF = OF.call(this, FF)), FF = FF || [], Object.isFrozen(FF) && (FF = FF.map((FF => FF.slice(0))));
        for (let pF = 0, HF = FF.length; pF < HF; pF++) {
          let jF = FF[pF];
          jF && (jF.isShared = !0, pF >= 32 && (jF.highByte = pF - 32 >> 5))
        }
        FF.sharedLength = FF.length;
        for (let pF in jF || [])
          if (pF >= 0) {
            let HF = FF[pF],
              oF = jF[pF];
            oF && (HF && ((FF.restoreStructures || (FF.restoreStructures = []))[pF] = HF), FF[pF] = oF)
          } return this.structures = FF
      }
      decode(FF, jF) {
        return this.unpack(FF, jF)
      }
    }

    function IF(FF) {
      try {
        if (!sF.trusted && !XF) {
          let FF = KF.sharedLength || 0;
          FF < KF.length && (KF.length = FF)
        }
        let jF;
        if (sF.randomAccessStructure && oF[WF] < 64 && oF[WF] >= 32 && bF ? (jF = bF(oF, WF, vF, sF), oF = null, FF && FF.lazy || !jF || (jF = jF.toJSON()), WF = vF) : jF = TF(), CF && (WF = CF.postBundlePosition, CF = null), XF && (KF.restoreStructures = null), WF == vF) KF && KF.restoreStructures && MF(), KF = null, oF = null, qF && (qF = null);
        else {
          if (WF > vF) throw new Error("Unexpected end of MessagePack data");
          if (!XF) {
            let FF;
            try {
              FF = JSON.stringify(jF, ((FF, jF) => "bigint" === typeof jF ? `${jF}n` : jF)).slice(0, 100)
            } catch (Hp) {
              FF = "(JSON view not available " + Hp + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + FF)
          }
        }
        return jF
      } catch (Hp) {
        throw KF && KF.restoreStructures && MF(), Wj(), (Hp instanceof RangeError || Hp.message.startsWith("Unexpected end of buffer") || WF > vF) && (Hp.incomplete = !0), Hp
      }
    }

    function MF() {
      for (let FF in KF.restoreStructures) KF[FF] = KF.restoreStructures[FF];
      KF.restoreStructures = null
    }

    function TF() {
      let FF = oF[WF++];
      if (FF < 160) {
        if (FF < 128) {
          if (FF < 64) return FF;
          {
            let jF = KF[63 & FF] || sF.getStructures && aF()[63 & FF];
            return jF ? (jF.read || (jF.read = xF(jF, 63 & FF)), jF.read()) : FF
          }
        }
        if (FF < 144) {
          if (FF -= 128, sF.mapsAsObjects) {
            let jF = {};
            for (let pF = 0; pF < FF; pF++) {
              let FF = PF();
              "__proto__" === FF && (FF = "__proto_"), jF[FF] = TF()
            }
            return jF
          } {
            let jF = new Map;
            for (let pF = 0; pF < FF; pF++) jF.set(TF(), TF());
            return jF
          }
        } {
          FF -= 144;
          let jF = new Array(FF);
          for (let pF = 0; pF < FF; pF++) jF[pF] = TF();
          return sF.freezeData ? Object.freeze(jF) : jF
        }
      }
      if (FF < 192) {
        let jF = FF - 160;
        if (yF >= WF) return zF.slice(WF - ZF, (WF += jF) - ZF);
        if (0 == yF && vF < 140) {
          let FF = jF < 16 ? wF(jF) : SF(jF);
          if (null != FF) return FF
        }
        return VF(jF)
      } {
        let jF;
        switch (FF) {
          case 192:
            return null;
          case 193:
            return CF ? (jF = TF(), jF > 0 ? CF[1].slice(CF.position1, CF.position1 += jF) : CF[0].slice(CF.position0, CF.position0 -= jF)) : hF;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (jF = oF[WF++], void 0 === jF) throw new Error("Unexpected end of buffer");
            return uF(jF);
          case 197:
            return jF = gF.getUint16(WF), WF += 2, uF(jF);
          case 198:
            return jF = gF.getUint32(WF), WF += 4, uF(jF);
          case 199:
            return rF(oF[WF++]);
          case 200:
            return jF = gF.getUint16(WF), WF += 2, rF(jF);
          case 201:
            return jF = gF.getUint32(WF), WF += 4, rF(jF);
          case 202:
            if (jF = gF.getFloat32(WF), sF.useFloat32 > 2) {
              let FF = tj[(127 & oF[WF]) << 1 | oF[WF + 1] >> 7];
              return WF += 4, (FF * jF + (jF > 0 ? .5 : -.5) | 0) / FF
            }
            return WF += 4, jF;
          case 203:
            return jF = gF.getFloat64(WF), WF += 8, jF;
          case 204:
            return oF[WF++];
          case 205:
            return jF = gF.getUint16(WF), WF += 2, jF;
          case 206:
            return jF = gF.getUint32(WF), WF += 4, jF;
          case 207:
            return "number" === sF.int64AsType ? (jF = 4294967296 * gF.getUint32(WF), jF += gF.getUint32(WF + 4)) : "string" === sF.int64AsType ? jF = gF.getBigUint64(WF).toString() : "auto" === sF.int64AsType ? (jF = gF.getBigUint64(WF), jF <= BigInt(2) << BigInt(52) && (jF = Number(jF))) : jF = gF.getBigUint64(WF), WF += 8, jF;
          case 208:
            return gF.getInt8(WF++);
          case 209:
            return jF = gF.getInt16(WF), WF += 2, jF;
          case 210:
            return jF = gF.getInt32(WF), WF += 4, jF;
          case 211:
            return "number" === sF.int64AsType ? (jF = 4294967296 * gF.getInt32(WF), jF += gF.getUint32(WF + 4)) : "string" === sF.int64AsType ? jF = gF.getBigInt64(WF).toString() : "auto" === sF.int64AsType ? (jF = gF.getBigInt64(WF), jF >= BigInt(-2) << BigInt(52) && jF <= BigInt(2) << BigInt(52) && (jF = Number(jF))) : jF = gF.getBigInt64(WF), WF += 8, jF;
          case 212:
            if (jF = oF[WF++], 114 == jF) return Fj(63 & oF[WF++]);
            {
              let FF = JF[jF];
              if (FF) return FF.read ? (WF++, FF.read(TF())) : FF.noBuffer ? (WF++, FF()) : FF(oF.subarray(WF, ++WF));
              throw new Error("Unknown extension " + jF)
            }
          case 213:
            return jF = oF[WF], 114 == jF ? (WF++, Fj(63 & oF[WF++], oF[WF++])) : rF(2);
          case 214:
            return rF(4);
          case 215:
            return rF(8);
          case 216:
            return rF(16);
          case 217:
            return jF = oF[WF++], yF >= WF ? zF.slice(WF - ZF, (WF += jF) - ZF) : EF(jF);
          case 218:
            return jF = gF.getUint16(WF), yF >= (WF += 2) ? zF.slice(WF - ZF, (WF += jF) - ZF) : dF(jF);
          case 219:
            return jF = gF.getUint32(WF), yF >= (WF += 4) ? zF.slice(WF - ZF, (WF += jF) - ZF) : nF(jF);
          case 220:
            return jF = gF.getUint16(WF), WF += 2, UF(jF);
          case 221:
            return jF = gF.getUint32(WF), WF += 4, UF(jF);
          case 222:
            return jF = gF.getUint16(WF), WF += 2, eF(jF);
          case 223:
            return jF = gF.getUint32(WF), WF += 4, eF(jF);
          default:
            if (FF >= 224) return FF - 256;
            if (void 0 === FF) {
              let FF = new Error("Unexpected end of MessagePack data");
              throw FF.incomplete = !0, FF
            }
            throw new Error("Unknown MessagePack token " + FF)
        }
      }
    }
    const LF = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function xF(FF, jF) {
      function pF() {
        if (pF.count++ > QF) {
          let pF = FF.read = new Function("r", "return function(){return " + (sF.freezeData ? "Object.freeze" : "") + "({" + FF.map((FF => "__proto__" === FF ? "__proto_:r()" : LF.test(FF) ? FF + ":r()" : "[" + JSON.stringify(FF) + "]:r()")).join(",") + "})}")(TF);
          return 0 === FF.highByte && (FF.read = fF(jF, FF.read)), pF()
        }
        let HF = {};
        for (let jF = 0, pF = FF.length; jF < pF; jF++) {
          let pF = FF[jF];
          "__proto__" === pF && (pF = "__proto_"), HF[pF] = TF()
        }
        return sF.freezeData ? Object.freeze(HF) : HF
      }
      return pF.count = 0, 0 === FF.highByte ? fF(jF, pF) : pF
    }
    const fF = (FF, jF) => function() {
      let pF = oF[WF++];
      if (0 === pF) return jF();
      let HF = FF < 32 ? -(FF + (pF << 5)) : FF + (pF << 5),
        vF = KF[HF] || aF()[HF];
      if (!vF) throw new Error("Record id is not defined for " + HF);
      return vF.read || (vF.read = xF(vF, FF)), vF.read()
    };

    function aF() {
      let FF = vj((() => (oF = null, sF.getStructures())));
      return KF = sF._mergeStructures(FF, KF)
    }
    var VF = AF,
      EF = AF,
      dF = AF,
      nF = AF;
    let BF = !1;

    function AF(FF) {
      let jF;
      if (FF < 16 && (jF = wF(FF))) return jF;
      if (FF > 64 && HF) return HF.decode(oF.subarray(WF, WF += FF));
      const pF = WF + FF,
        vF = [];
      for (jF = ""; WF < pF;) {
        const FF = oF[WF++];
        if (0 === (128 & FF)) vF.push(FF);
        else if (192 === (224 & FF)) {
          const jF = 63 & oF[WF++];
          vF.push((31 & FF) << 6 | jF)
        } else if (224 === (240 & FF)) {
          const jF = 63 & oF[WF++],
            pF = 63 & oF[WF++];
          vF.push((31 & FF) << 12 | jF << 6 | pF)
        } else if (240 === (248 & FF)) {
          let jF = (7 & FF) << 18 | (63 & oF[WF++]) << 12 | (63 & oF[WF++]) << 6 | 63 & oF[WF++];
          jF > 65535 && (jF -= 65536, vF.push(jF >>> 10 & 1023 | 55296), jF = 56320 | 1023 & jF), vF.push(jF)
        } else vF.push(FF);
        vF.length >= 4096 && (jF += GF.apply(String, vF), vF.length = 0)
      }
      return vF.length > 0 && (jF += GF.apply(String, vF)), jF
    }

    function UF(FF) {
      let jF = new Array(FF);
      for (let pF = 0; pF < FF; pF++) jF[pF] = TF();
      return sF.freezeData ? Object.freeze(jF) : jF
    }

    function eF(FF) {
      if (sF.mapsAsObjects) {
        let jF = {};
        for (let pF = 0; pF < FF; pF++) {
          let FF = PF();
          "__proto__" === FF && (FF = "__proto_"), jF[FF] = TF()
        }
        return jF
      } {
        let jF = new Map;
        for (let pF = 0; pF < FF; pF++) jF.set(TF(), TF());
        return jF
      }
    }
    var GF = String.fromCharCode;

    function SF(FF) {
      let jF = WF,
        pF = new Array(FF);
      for (let HF = 0; HF < FF; HF++) {
        const FF = oF[WF++];
        if ((128 & FF) > 0) return void(WF = jF);
        pF[HF] = FF
      }
      return GF.apply(String, pF)
    }

    function wF(FF) {
      if (FF < 4) {
        if (FF < 2) {
          if (0 === FF) return "";
          {
            let FF = oF[WF++];
            return (128 & FF) > 1 ? void(WF -= 1) : GF(FF)
          }
        } {
          let jF = oF[WF++],
            pF = oF[WF++];
          if ((128 & jF) > 0 || (128 & pF) > 0) return void(WF -= 2);
          if (FF < 3) return GF(jF, pF);
          let HF = oF[WF++];
          return (128 & HF) > 0 ? void(WF -= 3) : GF(jF, pF, HF)
        }
      } {
        let jF = oF[WF++],
          pF = oF[WF++],
          HF = oF[WF++],
          vF = oF[WF++];
        if ((128 & jF) > 0 || (128 & pF) > 0 || (128 & HF) > 0 || (128 & vF) > 0) return void(WF -= 4);
        if (FF < 6) {
          if (4 === FF) return GF(jF, pF, HF, vF);
          {
            let FF = oF[WF++];
            return (128 & FF) > 0 ? void(WF -= 5) : GF(jF, pF, HF, vF, FF)
          }
        }
        if (FF < 8) {
          let tF = oF[WF++],
            KF = oF[WF++];
          if ((128 & tF) > 0 || (128 & KF) > 0) return void(WF -= 6);
          if (FF < 7) return GF(jF, pF, HF, vF, tF, KF);
          let zF = oF[WF++];
          return (128 & zF) > 0 ? void(WF -= 7) : GF(jF, pF, HF, vF, tF, KF, zF)
        } {
          let tF = oF[WF++],
            KF = oF[WF++],
            zF = oF[WF++],
            CF = oF[WF++];
          if ((128 & tF) > 0 || (128 & KF) > 0 || (128 & zF) > 0 || (128 & CF) > 0) return void(WF -= 8);
          if (FF < 10) {
            if (8 === FF) return GF(jF, pF, HF, vF, tF, KF, zF, CF);
            {
              let FF = oF[WF++];
              return (128 & FF) > 0 ? void(WF -= 9) : GF(jF, pF, HF, vF, tF, KF, zF, CF, FF)
            }
          }
          if (FF < 12) {
            let qF = oF[WF++],
              gF = oF[WF++];
            if ((128 & qF) > 0 || (128 & gF) > 0) return void(WF -= 10);
            if (FF < 11) return GF(jF, pF, HF, vF, tF, KF, zF, CF, qF, gF);
            let iF = oF[WF++];
            return (128 & iF) > 0 ? void(WF -= 11) : GF(jF, pF, HF, vF, tF, KF, zF, CF, qF, gF, iF)
          } {
            let qF = oF[WF++],
              gF = oF[WF++],
              iF = oF[WF++],
              lF = oF[WF++];
            if ((128 & qF) > 0 || (128 & gF) > 0 || (128 & iF) > 0 || (128 & lF) > 0) return void(WF -= 12);
            if (FF < 14) {
              if (12 === FF) return GF(jF, pF, HF, vF, tF, KF, zF, CF, qF, gF, iF, lF);
              {
                let FF = oF[WF++];
                return (128 & FF) > 0 ? void(WF -= 13) : GF(jF, pF, HF, vF, tF, KF, zF, CF, qF, gF, iF, lF, FF)
              }
            } {
              let sF = oF[WF++],
                ZF = oF[WF++];
              if ((128 & sF) > 0 || (128 & ZF) > 0) return void(WF -= 14);
              if (FF < 15) return GF(jF, pF, HF, vF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF);
              let yF = oF[WF++];
              return (128 & yF) > 0 ? void(WF -= 15) : GF(jF, pF, HF, vF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF, yF)
            }
          }
        }
      }
    }

    function cF() {
      let FF, jF = oF[WF++];
      if (jF < 192) FF = jF - 160;
      else switch (jF) {
        case 217:
          FF = oF[WF++];
          break;
        case 218:
          FF = gF.getUint16(WF), WF += 2;
          break;
        case 219:
          FF = gF.getUint32(WF), WF += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return AF(FF)
    }

    function uF(FF) {
      return sF.copyBuffers ? Uint8Array.prototype.slice.call(oF, WF, WF += FF) : oF.subarray(WF, WF += FF)
    }

    function rF(FF) {
      let jF = oF[WF++];
      if (JF[jF]) {
        let pF;
        return JF[jF](oF.subarray(WF, pF = WF += FF), (FF => {
          WF = FF;
          try {
            return TF()
          } finally {
            WF = pF
          }
        }))
      }
      throw new Error("Unknown extension type " + jF)
    }
    var kF = new Array(4096);

    function PF() {
      let FF = oF[WF++];
      if (!(FF >= 160 && FF < 192)) return WF--, NF(TF());
      if (FF -= 160, yF >= WF) return zF.slice(WF - ZF, (WF += FF) - ZF);
      if (!(0 == yF && vF < 180)) return VF(FF);
      let jF, pF = 4095 & (FF << 5 ^ (FF > 1 ? gF.getUint16(WF) : FF > 0 ? oF[WF] : 0)),
        HF = kF[pF],
        tF = WF,
        KF = WF + FF - 3,
        CF = 0;
      if (HF && HF.bytes == FF) {
        for (; tF < KF;) {
          if (jF = gF.getUint32(tF), jF != HF[CF++]) {
            tF = 1879048192;
            break
          }
          tF += 4
        }
        for (KF += 3; tF < KF;)
          if (jF = oF[tF++], jF != HF[CF++]) {
            tF = 1879048192;
            break
          } if (tF === KF) return WF = tF, HF.string;
        KF -= 3, tF = WF
      }
      for (HF = [], kF[pF] = HF, HF.bytes = FF; tF < KF;) jF = gF.getUint32(tF), HF.push(jF), tF += 4;
      for (KF += 3; tF < KF;) jF = oF[tF++], HF.push(jF);
      let qF = FF < 16 ? wF(FF) : SF(FF);
      return HF.string = null != qF ? qF : VF(FF)
    }

    function NF(FF) {
      if ("string" === typeof FF) return FF;
      if ("number" === typeof FF || "boolean" === typeof FF || "bigint" === typeof FF) return FF.toString();
      if (null == FF) return FF + "";
      if (sF.allowArraysInMapKeys && Array.isArray(FF) && FF.flat().every((FF => ["string", "number", "boolean", "bigint"].includes(typeof FF)))) return FF.flat().toString();
      throw new Error("Invalid property type for record: " + typeof FF)
    }
    const Fj = (FF, jF) => {
      let pF = TF().map(NF),
        HF = FF;
      void 0 !== jF && (FF = FF < 32 ? -((jF << 5) + FF) : (jF << 5) + FF, pF.highByte = jF);
      let oF = KF[FF];
      return oF && (oF.isShared || XF) && ((KF.restoreStructures || (KF.restoreStructures = []))[FF] = oF), KF[FF] = pF, pF.read = xF(pF, HF), pF.read()
    };
    JF[0] = () => {}, JF[0].noBuffer = !0, JF[66] = FF => {
      let jF = FF.length,
        pF = BigInt(128 & FF[0] ? FF[0] - 256 : FF[0]);
      for (let HF = 1; HF < jF; HF++) pF <<= BigInt(8), pF += BigInt(FF[HF]);
      return pF
    };
    let jj = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    JF[101] = () => {
      let FF = TF();
      return (jj[FF[0]] || Error)(FF[1], {
        cause: FF[2]
      })
    }, JF[105] = FF => {
      if (!1 === sF.structuredClone) throw new Error("Structured clone extension is disabled");
      let jF = gF.getUint32(WF - 4);
      qF || (qF = new Map);
      let pF, HF = oF[WF];
      pF = HF >= 144 && HF < 160 || 220 == HF || 221 == HF ? [] : {};
      let vF = {
        target: pF
      };
      qF.set(jF, vF);
      let tF = TF();
      return vF.used ? Object.assign(pF, tF) : (vF.target = tF, tF)
    }, JF[112] = FF => {
      if (!1 === sF.structuredClone) throw new Error("Structured clone extension is disabled");
      let jF = gF.getUint32(WF - 4),
        pF = qF.get(jF);
      return pF.used = !0, pF.target
    }, JF[115] = () => new Set(TF());
    const pj = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((FF => FF + "Array"));
    let Hj = "object" === typeof globalThis ? globalThis : window;
    JF[116] = FF => {
      let jF = FF[0],
        pF = pj[jF];
      if (!pF) {
        if (16 === jF) {
          let jF = new ArrayBuffer(FF.length - 1);
          return new Uint8Array(jF).set(FF.subarray(1)), jF
        }
        throw new Error("Could not find typed array for code " + jF)
      }
      return new Hj[pF](Uint8Array.prototype.slice.call(FF, 1).buffer)
    }, JF[120] = () => {
      let FF = TF();
      return new RegExp(FF[0], FF[1])
    };
    const oj = [];

    function vj(FF) {
      YF && YF();
      let jF = vF,
        pF = WF,
        HF = lF,
        tF = ZF,
        JF = yF,
        RF = zF,
        DF = iF,
        hF = qF,
        bF = CF,
        OF = new Uint8Array(oF.slice(0, vF)),
        QF = KF,
        mF = KF.slice(0, KF.length),
        IF = sF,
        MF = XF,
        TF = FF();
      return vF = jF, WF = pF, lF = HF, ZF = tF, yF = JF, zF = RF, iF = DF, qF = hF, CF = bF, oF = OF, XF = MF, (KF = QF).splice(0, KF.length, ...mF), sF = IF, gF = new DataView(oF.buffer, oF.byteOffset, oF.byteLength), TF
    }

    function Wj() {
      oF = null, qF = null, KF = null
    }
    JF[98] = FF => {
      let jF = (FF[0] << 24) + (FF[1] << 16) + (FF[2] << 8) + FF[3],
        pF = WF;
      return WF += jF - FF.length, CF = oj, (CF = [cF(), cF()]).position0 = 0, CF.position1 = 0, CF.postBundlePosition = WF, WF = pF, TF()
    }, JF[255] = FF => 4 == FF.length ? new Date(1e3 * (16777216 * FF[0] + (FF[1] << 16) + (FF[2] << 8) + FF[3])) : 8 == FF.length ? new Date(((FF[0] << 22) + (FF[1] << 14) + (FF[2] << 6) + (FF[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & FF[3]) + 16777216 * FF[4] + (FF[5] << 16) + (FF[6] << 8) + FF[7])) : 12 == FF.length ? new Date(((FF[0] << 24) + (FF[1] << 16) + (FF[2] << 8) + FF[3]) / 1e6 + 1e3 * ((128 & FF[4] ? -281474976710656 : 0) + 1099511627776 * FF[6] + 4294967296 * FF[7] + 16777216 * FF[8] + (FF[9] << 16) + (FF[10] << 8) + FF[11])) : new Date("invalid");
    const tj = new Array(147);
    for (let op = 0; op < 256; op++) tj[op] = +("1e" + Math.floor(45.15 - .30103 * op));
    const Kj = mF;
    var zj = new mF({
      useRecords: !1
    });
    const Cj = zj.unpack,
      qj = zj.unpackMultiple,
      gj = zj.unpack,
      ij = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let lj, sj, Zj, yj = new Float32Array(1),
      Jj = new Uint8Array(yj.buffer, 0, 4);

    function Rj(FF) {
      yj[0] = FF;
      let jF = tj[(127 & Jj[3]) << 1 | Jj[2] >> 7];
      return (jF * FF + (FF > 0 ? .5 : -.5) | 0) / jF
    }
    try {
      lj = new TextEncoder
    } catch (Hp) {}
    const Dj = "undefined" !== typeof Buffer,
      hj = Dj ? function(FF) {
        return Buffer.allocUnsafeSlow(FF)
      } : Uint8Array,
      bj = Dj ? Buffer : Uint8Array,
      Oj = Dj ? 4294967296 : 2144337920;
    let Yj, Xj, Qj, mj, Ij, Mj = 0,
      Tj = null;
    const Lj = /[\u0080-\uFFFF]/,
      xj = Symbol("record-id");
    class fj extends mF {
      constructor(FF) {
        let jF, pF, HF, oF;
        super(FF), this.offset = 0;
        let vF = bj.prototype.utf8Write ? function(FF, jF) {
            return Yj.utf8Write(FF, jF, Yj.byteLength - jF)
          } : !(!lj || !lj.encodeInto) && function(FF, jF) {
            return lj.encodeInto(FF, Yj.subarray(jF)).written
          },
          WF = this;
        FF || (FF = {});
        let tF = FF && FF.sequential,
          KF = FF.structures || FF.saveStructures,
          zF = FF.maxSharedStructures;
        if (null == zF && (zF = KF ? 32 : 0), zF > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        FF.structuredClone && void 0 == FF.moreTypes && (this.moreTypes = !0);
        let CF = FF.maxOwnStructures;
        null == CF && (CF = KF ? 32 : 64), this.structures || 0 == FF.useRecords || (this.structures = []);
        let qF = zF > 32 || CF + zF > 64,
          gF = zF + 64,
          iF = zF + CF + 64;
        if (iF > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let lF = [],
          sF = 0,
          ZF = 0;
        this.pack = this.encode = function(FF, vF) {
          if (Yj || (Yj = new hj(8192), Qj = Yj.dataView || (Yj.dataView = new DataView(Yj.buffer, 0, 8192)), Mj = 0), mj = Yj.length - 10, mj - Mj < 2048 ? (Yj = new hj(Yj.length), Qj = Yj.dataView || (Yj.dataView = new DataView(Yj.buffer, 0, Yj.length)), mj = Yj.length - 10, Mj = 0) : Mj = Mj + 7 & 2147483640, jF = Mj, vF & Pj && (Mj += 255 & vF), oF = WF.structuredClone ? new Map : null, WF.bundleStrings && "string" !== typeof FF ? (Tj = [], Tj.size = 1 / 0) : Tj = null, HF = WF.structures, HF) {
            HF.uninitialized && (HF = WF._mergeStructures(WF.getStructures()));
            let FF = HF.sharedLength || 0;
            if (FF > zF) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + HF.sharedLength);
            if (!HF.transitions) {
              HF.transitions = Object.create(null);
              for (let jF = 0; jF < FF; jF++) {
                let FF = HF[jF];
                if (!FF) continue;
                let pF, oF = HF.transitions;
                for (let jF = 0, HF = FF.length; jF < HF; jF++) {
                  let HF = FF[jF];
                  pF = oF[HF], pF || (pF = oF[HF] = Object.create(null)), oF = pF
                }
                oF[xj] = jF + 64
              }
              this.lastNamedStructuresLength = FF
            }
            tF || (HF.nextId = FF + 64)
          }
          let KF;
          pF && (pF = !1);
          try {
            WF.randomAccessStructure && FF && FF.constructor && FF.constructor === Object ? mF(FF) : RF(FF);
            let pF = Tj;
            if (Tj && dj(jF, RF, 0), oF && oF.idsToInsert) {
              let FF = oF.idsToInsert.sort(((FF, jF) => FF.offset > jF.offset ? 1 : -1)),
                HF = FF.length,
                vF = -1;
              for (; pF && HF > 0;) {
                let oF = FF[--HF].offset + jF;
                oF < pF.stringsPosition + jF && -1 === vF && (vF = 0), oF > pF.position + jF ? vF >= 0 && (vF += 6) : (vF >= 0 && (Qj.setUint32(pF.position + jF, Qj.getUint32(pF.position + jF) + vF), vF = -1), pF = pF.previous, HF++)
              }
              vF >= 0 && pF && Qj.setUint32(pF.position + jF, Qj.getUint32(pF.position + jF) + vF), Mj += 6 * FF.length, Mj > mj && YF(Mj), WF.offset = Mj;
              let tF = function(FF, jF) {
                let pF, HF = 6 * jF.length,
                  oF = FF.length - HF;
                for (; pF = jF.pop();) {
                  let jF = pF.offset,
                    vF = pF.id;
                  FF.copyWithin(jF + HF, jF, oF), HF -= 6;
                  let WF = jF + HF;
                  FF[WF++] = 214, FF[WF++] = 105, FF[WF++] = vF >> 24, FF[WF++] = vF >> 16 & 255, FF[WF++] = vF >> 8 & 255, FF[WF++] = 255 & vF, oF = jF
                }
                return FF
              }(Yj.subarray(jF, Mj), FF);
              return oF = null, tF
            }
            return WF.offset = Mj, vF & rj ? (Yj.start = jF, Yj.end = Mj, Yj) : Yj.subarray(jF, Mj)
          } catch (Hp) {
            throw KF = Hp, Hp
          } finally {
            if (HF && (yF(), pF && WF.saveStructures)) {
              let pF = HF.sharedLength || 0,
                oF = Yj.subarray(jF, Mj),
                tF = Bj(HF, WF);
              if (!KF) return !1 === WF.saveStructures(tF, tF.isCompatible) ? WF.pack(FF, vF) : (WF.lastNamedStructuresLength = pF, Yj.length > 1073741824 && (Yj = null), oF)
            }
            Yj.length > 1073741824 && (Yj = null), vF & kj && (Mj = jF)
          }
        };
        const yF = () => {
            ZF < 10 && ZF++;
            let FF = HF.sharedLength || 0;
            if (HF.length > FF && !tF && (HF.length = FF), sF > 1e4) HF.transitions = null, ZF = 0, sF = 0, lF.length > 0 && (lF = []);
            else if (lF.length > 0 && !tF) {
              for (let FF = 0, jF = lF.length; FF < jF; FF++) lF[FF][xj] = 0;
              lF = []
            }
          },
          JF = FF => {
            var jF = FF.length;
            jF < 16 ? Yj[Mj++] = 144 | jF : jF < 65536 ? (Yj[Mj++] = 220, Yj[Mj++] = jF >> 8, Yj[Mj++] = 255 & jF) : (Yj[Mj++] = 221, Qj.setUint32(Mj, jF), Mj += 4);
            for (let pF = 0; pF < jF; pF++) RF(FF[pF])
          },
          RF = FF => {
            Mj > mj && (Yj = YF(Mj));
            var pF, HF = typeof FF;
            if ("string" === HF) {
              let HF, oF = FF.length;
              if (Tj && oF >= 4 && oF < 4096) {
                if ((Tj.size += oF) > 21760) {
                  let FF, pF, HF = (Tj[0] ? 3 * Tj[0].length + Tj[1].length : 0) + 10;
                  Mj + HF > mj && (Yj = YF(Mj + HF)), Tj.position ? (pF = Tj, Yj[Mj] = 200, Mj += 3, Yj[Mj++] = 98, FF = Mj - jF, Mj += 4, dj(jF, RF, 0), Qj.setUint16(FF + jF - 3, Mj - jF - FF)) : (Yj[Mj++] = 214, Yj[Mj++] = 98, FF = Mj - jF, Mj += 4), Tj = ["", ""], Tj.previous = pF, Tj.size = 0, Tj.position = FF
                }
                let pF = Lj.test(FF);
                return Tj[pF ? 0 : 1] += FF, Yj[Mj++] = 193, void RF(pF ? -oF : oF)
              }
              HF = oF < 32 ? 1 : oF < 256 ? 2 : oF < 65536 ? 3 : 5;
              let WF = 3 * oF;
              if (Mj + WF > mj && (Yj = YF(Mj + WF)), oF < 64 || !vF) {
                let jF, vF, WF, tF = Mj + HF;
                for (jF = 0; jF < oF; jF++) vF = FF.charCodeAt(jF), vF < 128 ? Yj[tF++] = vF : vF < 2048 ? (Yj[tF++] = vF >> 6 | 192, Yj[tF++] = 63 & vF | 128) : 55296 === (64512 & vF) && 56320 === (64512 & (WF = FF.charCodeAt(jF + 1))) ? (vF = 65536 + ((1023 & vF) << 10) + (1023 & WF), jF++, Yj[tF++] = vF >> 18 | 240, Yj[tF++] = vF >> 12 & 63 | 128, Yj[tF++] = vF >> 6 & 63 | 128, Yj[tF++] = 63 & vF | 128) : (Yj[tF++] = vF >> 12 | 224, Yj[tF++] = vF >> 6 & 63 | 128, Yj[tF++] = 63 & vF | 128);
                pF = tF - Mj - HF
              } else pF = vF(FF, Mj + HF);
              pF < 32 ? Yj[Mj++] = 160 | pF : pF < 256 ? (HF < 2 && Yj.copyWithin(Mj + 2, Mj + 1, Mj + 1 + pF), Yj[Mj++] = 217, Yj[Mj++] = pF) : pF < 65536 ? (HF < 3 && Yj.copyWithin(Mj + 3, Mj + 2, Mj + 2 + pF), Yj[Mj++] = 218, Yj[Mj++] = pF >> 8, Yj[Mj++] = 255 & pF) : (HF < 5 && Yj.copyWithin(Mj + 5, Mj + 3, Mj + 3 + pF), Yj[Mj++] = 219, Qj.setUint32(Mj, pF), Mj += 4), Mj += pF
            } else if ("number" === HF)
              if (FF >>> 0 === FF) FF < 32 || FF < 128 && !1 === this.useRecords || FF < 64 && !this.randomAccessStructure ? Yj[Mj++] = FF : FF < 256 ? (Yj[Mj++] = 204, Yj[Mj++] = FF) : FF < 65536 ? (Yj[Mj++] = 205, Yj[Mj++] = FF >> 8, Yj[Mj++] = 255 & FF) : (Yj[Mj++] = 206, Qj.setUint32(Mj, FF), Mj += 4);
              else if ((FF | 0) === FF) FF >= -32 ? Yj[Mj++] = 256 + FF : FF >= -128 ? (Yj[Mj++] = 208, Yj[Mj++] = FF + 256) : FF >= -32768 ? (Yj[Mj++] = 209, Qj.setInt16(Mj, FF), Mj += 2) : (Yj[Mj++] = 210, Qj.setInt32(Mj, FF), Mj += 4);
            else {
              let jF;
              if ((jF = this.useFloat32) > 0 && FF < 4294967296 && FF >= -2147483648) {
                let pF;
                if (Yj[Mj++] = 202, Qj.setFloat32(Mj, FF), jF < 4 || ((pF = FF * tj[(127 & Yj[Mj]) << 1 | Yj[Mj + 1] >> 7]) | 0) === pF) return void(Mj += 4);
                Mj--
              }
              Yj[Mj++] = 203, Qj.setFloat64(Mj, FF), Mj += 8
            } else if ("object" === HF || "function" === HF)
              if (FF) {
                if (oF) {
                  let pF = oF.get(FF);
                  if (pF) {
                    if (!pF.id) {
                      let FF = oF.idsToInsert || (oF.idsToInsert = []);
                      pF.id = FF.push(pF)
                    }
                    return Yj[Mj++] = 214, Yj[Mj++] = 112, Qj.setUint32(Mj, pF.id), void(Mj += 4)
                  }
                  oF.set(FF, {
                    offset: Mj - jF
                  })
                }
                let vF = FF.constructor;
                if (vF === Object) OF(FF);
                else if (vF === Array) JF(FF);
                else if (vF === Map)
                  if (this.mapAsEmptyObject) Yj[Mj++] = 128;
                  else {
                    (pF = FF.size) < 16 ? Yj[Mj++] = 128 | pF : pF < 65536 ? (Yj[Mj++] = 222, Yj[Mj++] = pF >> 8, Yj[Mj++] = 255 & pF) : (Yj[Mj++] = 223, Qj.setUint32(Mj, pF), Mj += 4);
                    for (let [jF, pF] of FF) RF(jF), RF(pF)
                  }
                else {
                  for (let jF = 0, pF = sj.length; jF < pF; jF++) {
                    if (FF instanceof Zj[jF]) {
                      let pF = sj[jF];
                      if (pF.write) {
                        pF.type && (Yj[Mj++] = 212, Yj[Mj++] = pF.type, Yj[Mj++] = 0);
                        let jF = pF.write.call(this, FF);
                        return void(jF === FF ? Array.isArray(FF) ? JF(FF) : OF(FF) : RF(jF))
                      }
                      let HF, oF = Yj,
                        vF = Qj,
                        WF = Mj;
                      Yj = null;
                      try {
                        HF = pF.pack.call(this, FF, (FF => (Yj = oF, oF = null, Mj += FF, Mj > mj && YF(Mj), {
                          target: Yj,
                          targetView: Qj,
                          position: Mj - FF
                        })), RF)
                      } finally {
                        oF && (Yj = oF, Qj = vF, Mj = WF, mj = Yj.length - 10)
                      }
                      return void(HF && (HF.length + Mj > mj && YF(HF.length + Mj), Mj = Ej(HF, Yj, Mj, pF.type)))
                    }
                  }
                  if (Array.isArray(FF)) JF(FF);
                  else {
                    if (FF.toJSON) {
                      const jF = FF.toJSON();
                      if (jF !== FF) return RF(jF)
                    }
                    if ("function" === HF) return RF(this.writeFunction && this.writeFunction(FF));
                    OF(FF)
                  }
                }
              } else Yj[Mj++] = 192;
            else if ("boolean" === HF) Yj[Mj++] = FF ? 195 : 194;
            else if ("bigint" === HF) {
              if (FF < BigInt(1) << BigInt(63) && FF >= -(BigInt(1) << BigInt(63))) Yj[Mj++] = 211, Qj.setBigInt64(Mj, FF);
              else if (FF < BigInt(1) << BigInt(64) && FF > 0) Yj[Mj++] = 207, Qj.setBigUint64(Mj, FF);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return RF(FF.toString());
                  if (this.useBigIntExtension && FF < BigInt(2) ** BigInt(1023) && FF > -(BigInt(2) ** BigInt(1023))) {
                    Yj[Mj++] = 199, Mj++, Yj[Mj++] = 66;
                    let jF, pF = [];
                    do {
                      let HF = FF & BigInt(255);
                      jF = (HF & BigInt(128)) === (FF < BigInt(0) ? BigInt(128) : BigInt(0)), pF.push(HF), FF >>= BigInt(8)
                    } while (FF !== BigInt(0) && FF !== BigInt(-1) || !jF);
                    Yj[Mj - 2] = pF.length;
                    for (let FF = pF.length; FF > 0;) Yj[Mj++] = Number(pF[--FF]);
                    return
                  }
                  throw new RangeError(FF + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                Yj[Mj++] = 203, Qj.setFloat64(Mj, Number(FF))
              }
              Mj += 8
            } else {
              if ("undefined" !== HF) throw new Error("Unknown type: " + HF);
              this.encodeUndefinedAsNil ? Yj[Mj++] = 192 : (Yj[Mj++] = 212, Yj[Mj++] = 0, Yj[Mj++] = 0)
            }
          },
          DF = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? FF => {
            let jF;
            if (this.skipValues) {
              jF = [];
              for (let pF in FF) "function" === typeof FF.hasOwnProperty && !FF.hasOwnProperty(pF) || this.skipValues.includes(FF[pF]) || jF.push(pF)
            } else jF = Object.keys(FF);
            let pF, HF = jF.length;
            if (HF < 16 ? Yj[Mj++] = 128 | HF : HF < 65536 ? (Yj[Mj++] = 222, Yj[Mj++] = HF >> 8, Yj[Mj++] = 255 & HF) : (Yj[Mj++] = 223, Qj.setUint32(Mj, HF), Mj += 4), this.coercibleKeyAsNumber)
              for (let oF = 0; oF < HF; oF++) {
                pF = jF[oF];
                let HF = Number(pF);
                RF(isNaN(HF) ? pF : HF), RF(FF[pF])
              } else
                for (let oF = 0; oF < HF; oF++) RF(pF = jF[oF]), RF(FF[pF])
          } : FF => {
            Yj[Mj++] = 222;
            let pF = Mj - jF;
            Mj += 2;
            let HF = 0;
            for (let jF in FF)("function" !== typeof FF.hasOwnProperty || FF.hasOwnProperty(jF)) && (RF(jF), RF(FF[jF]), HF++);
            if (HF > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            Yj[pF++ + jF] = HF >> 8, Yj[pF + jF] = 255 & HF
          },
          hF = !1 === this.useRecords ? DF : FF.progressiveRecords && !qF ? FF => {
            let pF, oF, vF = HF.transitions || (HF.transitions = Object.create(null)),
              WF = Mj++ - jF;
            for (let tF in FF)
              if ("function" !== typeof FF.hasOwnProperty || FF.hasOwnProperty(tF)) {
                if (pF = vF[tF], pF) vF = pF;
                else {
                  let KF = Object.keys(FF),
                    zF = vF;
                  vF = HF.transitions;
                  let CF = 0;
                  for (let FF = 0, jF = KF.length; FF < jF; FF++) {
                    let jF = KF[FF];
                    pF = vF[jF], pF || (pF = vF[jF] = Object.create(null), CF++), vF = pF
                  }
                  WF + jF + 1 == Mj ? (Mj--, XF(vF, KF, CF)) : QF(vF, KF, WF, CF), oF = !0, vF = zF[tF]
                }
                RF(FF[tF])
              } if (!oF) {
              let pF = vF[xj];
              pF ? Yj[WF + jF] = pF : QF(vF, Object.keys(FF), WF, 0)
            }
          } : FF => {
            let jF, pF = HF.transitions || (HF.transitions = Object.create(null)),
              oF = 0;
            for (let HF in FF)("function" !== typeof FF.hasOwnProperty || FF.hasOwnProperty(HF)) && (jF = pF[HF], jF || (jF = pF[HF] = Object.create(null), oF++), pF = jF);
            let vF = pF[xj];
            vF ? vF >= 96 && qF ? (Yj[Mj++] = 96 + (31 & (vF -= 96)), Yj[Mj++] = vF >> 5) : Yj[Mj++] = vF : XF(pF, pF.__keys__ || Object.keys(FF), oF);
            for (let HF in FF)("function" !== typeof FF.hasOwnProperty || FF.hasOwnProperty(HF)) && RF(FF[HF])
          },
          bF = "function" == typeof this.useRecords && this.useRecords,
          OF = bF ? FF => {
            bF(FF) ? hF(FF) : DF(FF)
          } : hF,
          YF = FF => {
            let pF;
            if (FF > 16777216) {
              if (FF - jF > Oj) throw new Error("Packed buffer would be larger than maximum buffer size");
              pF = Math.min(Oj, 4096 * Math.round(Math.max((FF - jF) * (FF > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else pF = 1 + (Math.max(FF - jF << 2, Yj.length - 1) >> 12) << 12;
            let HF = new hj(pF);
            return Qj = HF.dataView || (HF.dataView = new DataView(HF.buffer, 0, pF)), FF = Math.min(FF, Yj.length), Yj.copy ? Yj.copy(HF, 0, jF, FF) : HF.set(Yj.slice(jF, FF)), Mj -= jF, jF = 0, mj = HF.length - 10, Yj = HF
          },
          XF = (FF, jF, oF) => {
            let vF = HF.nextId;
            vF || (vF = 64), vF < gF && this.shouldShareStructure && !this.shouldShareStructure(jF) ? (vF = HF.nextOwnId, vF < iF || (vF = gF), HF.nextOwnId = vF + 1) : (vF >= iF && (vF = gF), HF.nextId = vF + 1);
            let WF = jF.highByte = vF >= 96 && qF ? vF - 96 >> 5 : -1;
            FF[xj] = vF, FF.__keys__ = jF, HF[vF - 64] = jF, vF < gF ? (jF.isShared = !0, HF.sharedLength = vF - 63, pF = !0, WF >= 0 ? (Yj[Mj++] = 96 + (31 & vF), Yj[Mj++] = WF) : Yj[Mj++] = vF) : (WF >= 0 ? (Yj[Mj++] = 213, Yj[Mj++] = 114, Yj[Mj++] = 96 + (31 & vF), Yj[Mj++] = WF) : (Yj[Mj++] = 212, Yj[Mj++] = 114, Yj[Mj++] = vF), oF && (sF += ZF * oF), lF.length >= CF && (lF.shift()[xj] = 0), lF.push(FF), RF(jF))
          },
          QF = (FF, pF, HF, oF) => {
            let vF = Yj,
              WF = Mj,
              tF = mj,
              KF = jF;
            Yj = Xj, Mj = 0, jF = 0, Yj || (Xj = Yj = new hj(8192)), mj = Yj.length - 10, XF(FF, pF, oF), Xj = Yj;
            let zF = Mj;
            if (Yj = vF, Mj = WF, mj = tF, jF = KF, zF > 1) {
              let FF = Mj + zF - 1;
              FF > mj && YF(FF);
              let pF = HF + jF;
              Yj.copyWithin(pF + zF, pF + 1, Mj), Yj.set(Xj.slice(0, zF), pF), Mj = FF
            } else Yj[HF + jF] = Xj[0]
          },
          mF = FF => {
            let oF = Ij(FF, Yj, jF, Mj, HF, YF, ((FF, jF, HF) => {
              if (HF) return pF = !0;
              Mj = jF;
              let oF = Yj;
              return RF(FF), yF(), oF !== Yj ? {
                position: Mj,
                targetView: Qj,
                target: Yj
              } : Mj
            }), this);
            if (0 === oF) return OF(FF);
            Mj = oF
          }
      }
      useBuffer(FF) {
        Yj = FF, Qj = Yj.dataView || (Yj.dataView = new DataView(Yj.buffer, Yj.byteOffset, Yj.byteLength)), Mj = 0
      }
      set position(FF) {
        Mj = FF
      }
      get position() {
        return Mj
      }
      set buffer(FF) {
        Yj = FF
      }
      get buffer() {
        return Yj
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function aj(FF, jF, pF, HF) {
      let oF = FF.byteLength;
      if (oF + 1 < 256) {
        var {
          target: vF,
          position: WF
        } = pF(4 + oF);
        vF[WF++] = 199, vF[WF++] = oF + 1
      } else if (oF + 1 < 65536) {
        var {
          target: vF,
          position: WF
        } = pF(5 + oF);
        vF[WF++] = 200, vF[WF++] = oF + 1 >> 8, vF[WF++] = oF + 1 & 255
      } else {
        var {
          target: vF,
          position: WF,
          targetView: tF
        } = pF(7 + oF);
        vF[WF++] = 201, tF.setUint32(WF, oF + 1), WF += 4
      }
      vF[WF++] = 116, vF[WF++] = jF, FF.buffer || (FF = new Uint8Array(FF)), vF.set(new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength), WF)
    }

    function Vj(FF, jF) {
      let pF = FF.byteLength;
      var HF, oF;
      if (pF < 256) {
        var {
          target: HF,
          position: oF
        } = jF(pF + 2);
        HF[oF++] = 196, HF[oF++] = pF
      } else if (pF < 65536) {
        var {
          target: HF,
          position: oF
        } = jF(pF + 3);
        HF[oF++] = 197, HF[oF++] = pF >> 8, HF[oF++] = 255 & pF
      } else {
        var {
          target: HF,
          position: oF,
          targetView: vF
        } = jF(pF + 5);
        HF[oF++] = 198, vF.setUint32(oF, pF), oF += 4
      }
      HF.set(FF, oF)
    }

    function Ej(FF, jF, pF, HF) {
      let oF = FF.length;
      switch (oF) {
        case 1:
          jF[pF++] = 212;
          break;
        case 2:
          jF[pF++] = 213;
          break;
        case 4:
          jF[pF++] = 214;
          break;
        case 8:
          jF[pF++] = 215;
          break;
        case 16:
          jF[pF++] = 216;
          break;
        default:
          oF < 256 ? (jF[pF++] = 199, jF[pF++] = oF) : oF < 65536 ? (jF[pF++] = 200, jF[pF++] = oF >> 8, jF[pF++] = 255 & oF) : (jF[pF++] = 201, jF[pF++] = oF >> 24, jF[pF++] = oF >> 16 & 255, jF[pF++] = oF >> 8 & 255, jF[pF++] = 255 & oF)
      }
      return jF[pF++] = HF, jF.set(FF, pF), pF += oF
    }

    function dj(FF, jF, pF) {
      if (Tj.length > 0) {
        Qj.setUint32(Tj.position + FF, Mj + pF - Tj.position - FF), Tj.stringsPosition = Mj - FF;
        let HF = Tj;
        Tj = null, jF(HF[0]), jF(HF[1])
      }
    }

    function nj(FF) {
      if (FF.Class) {
        if (!FF.pack && !FF.write) throw new Error("Extension has no pack or write function");
        if (FF.pack && !FF.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        Zj.unshift(FF.Class), sj.unshift(FF)
      }! function(FF) {
        FF.unpack ? JF[FF.type] = FF.unpack : JF[FF.type] = FF
      }(FF)
    }

    function Bj(FF, jF) {
      return FF.isCompatible = FF => {
        let pF = !FF || (jF.lastNamedStructuresLength || 0) === FF.length;
        return pF || jF._mergeStructures(FF), pF
      }, FF
    }
    Zj = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, DF], sj = [{
      pack(FF, jF, pF) {
        let HF = FF.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === FF.getMilliseconds()) && HF >= 0 && HF < 4294967296) {
          let {
            target: FF,
            targetView: pF,
            position: oF
          } = jF(6);
          FF[oF++] = 214, FF[oF++] = 255, pF.setUint32(oF, HF)
        } else if (HF > 0 && HF < 4294967296) {
          let {
            target: pF,
            targetView: oF,
            position: vF
          } = jF(10);
          pF[vF++] = 215, pF[vF++] = 255, oF.setUint32(vF, 4e6 * FF.getMilliseconds() + (HF / 1e3 / 4294967296 | 0)), oF.setUint32(vF + 4, HF)
        } else if (isNaN(HF)) {
          if (this.onInvalidDate) return jF(0), pF(this.onInvalidDate());
          let {
            target: FF,
            targetView: HF,
            position: oF
          } = jF(3);
          FF[oF++] = 212, FF[oF++] = 255, FF[oF++] = 255
        } else {
          let {
            target: pF,
            targetView: oF,
            position: vF
          } = jF(15);
          pF[vF++] = 199, pF[vF++] = 12, pF[vF++] = 255, oF.setUint32(vF, 1e6 * FF.getMilliseconds()), oF.setBigInt64(vF + 4, BigInt(Math.floor(HF)))
        }
      }
    }, {
      pack(FF, jF, pF) {
        if (this.setAsEmptyObject) return jF(0), pF({});
        let HF = Array.from(FF),
          {
            target: oF,
            position: vF
          } = jF(this.moreTypes ? 3 : 0);
        this.moreTypes && (oF[vF++] = 212, oF[vF++] = 115, oF[vF++] = 0), pF(HF)
      }
    }, {
      pack(FF, jF, pF) {
        let {
          target: HF,
          position: oF
        } = jF(this.moreTypes ? 3 : 0);
        this.moreTypes && (HF[oF++] = 212, HF[oF++] = 101, HF[oF++] = 0), pF([FF.name, FF.message, FF.cause])
      }
    }, {
      pack(FF, jF, pF) {
        let {
          target: HF,
          position: oF
        } = jF(this.moreTypes ? 3 : 0);
        this.moreTypes && (HF[oF++] = 212, HF[oF++] = 120, HF[oF++] = 0), pF([FF.source, FF.flags])
      }
    }, {
      pack(FF, jF) {
        this.moreTypes ? aj(FF, 16, jF) : Vj(Dj ? Buffer.from(FF) : new Uint8Array(FF), jF)
      }
    }, {
      pack(FF, jF) {
        let pF = FF.constructor;
        pF !== bj && this.moreTypes ? aj(FF, pj.indexOf(pF.name), jF) : Vj(FF, jF)
      }
    }, {
      pack(FF, jF) {
        let {
          target: pF,
          position: HF
        } = jF(1);
        pF[HF] = 193
      }
    }];
    let Aj = new fj({
      useRecords: !1
    });
    const Uj = Aj.pack,
      ej = Aj.pack,
      Gj = fj,
      {
        NEVER: Sj,
        ALWAYS: wj,
        DECIMAL_ROUND: cj,
        DECIMAL_FIT: uj
      } = ij,
      rj = 512,
      kj = 1024,
      Pj = 2048;
    const Nj = function(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!FF || "object" !== typeof FF) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const pF = new mF(jF);
        let HF;
        const oF = FF => {
          let jF;
          HF && (FF = Buffer.concat([HF, FF]), HF = void 0);
          try {
            jF = pF.unpackMultiple(FF)
          } catch (oF) {
            if (!oF.incomplete) throw oF;
            HF = FF.slice(oF.lastPosition), jF = oF.values
          }
          return jF
        };
        return "function" === typeof FF[Symbol.iterator] ? function*() {
          for (const jF of FF) yield* oF(jF)
        }() : "function" === typeof FF[Symbol.asyncIterator] ? async function*() {
          for await (const jF of FF) yield* oF(jF)
        }(): void 0
      },
      Fp = function(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (FF && "object" === typeof FF) {
          if ("function" === typeof FF[Symbol.iterator]) return function*(FF, jF) {
            const pF = new fj(jF);
            for (const HF of FF) yield pF.pack(HF)
          }(FF, jF);
          if ("function" === typeof FF.then || "function" === typeof FF[Symbol.asyncIterator]) return async function*(FF, jF) {
            const pF = new fj(jF);
            for await (const HF of FF) yield pF.pack(HF)
          }(FF, jF);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      jp = !1,
      pp = !0
  },
  10702: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      $changes: () => sF,
      $childType: () => ZF,
      $decoder: () => CF,
      $deleteByIndex: () => iF,
      $encoder: () => zF,
      $filter: () => qF,
      $getByIndex: () => gF,
      $numFields: () => QF,
      $refId: () => tF,
      $track: () => KF,
      $values: () => hF,
      ArraySchema: () => HH,
      Callbacks: () => Ho,
      ChangeTree: () => Mp,
      CollectionSchema: () => WH,
      Decoder: () => uH,
      Encoder: () => GH,
      FieldBuilder: () => zH,
      MapSchema: () => vH,
      Metadata: () => cj,
      OPERATION: () => oF,
      Reflection: () => NH,
      ReflectionField: () => kH,
      ReflectionType: () => PH,
      Root: () => LH,
      Schema: () => MH,
      SetSchema: () => tH,
      StateCallbackStrategy: () => po,
      StateView: () => EH,
      StreamSchema: () => KH,
      TypeContext: () => Bj,
      createPool: () => vo,
      decode: () => Rj,
      decodeKeyValueOperation: () => kp,
      decodeSchemaOperation: () => rp,
      defineCustomTypes: () => Oj,
      defineTypes: () => QH,
      deprecated: () => YH,
      dumpChanges: () => IH,
      encode: () => jj,
      encodeArray: () => dp,
      encodeIndexedEntry: () => Vp,
      encodeKeyValueOperation: () => Ep,
      encodeMapEntry: () => ap,
      encodeSchemaOperation: () => fp,
      Ql: () => ZH,
      fullStateOnly: () => DH,
      getDecoderStateCallbacks: () => Fo,
      getEncodeDescriptor: () => Fp,
      getRawChangesCallback: () => jo,
      isBuilder: () => CH,
      patchOnly: () => RH,
      registerType: () => bj,
      schema: () => mH,
      t: () => lH,
      type: () => hH,
      unreliable: () => JH,
      view: () => yH
    });
    const HF = 255;
    var oF;

    function vF(FF) {
      Object.defineProperty(FF, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(FF) {
      FF[FF.ADD = 128] = "ADD", FF[FF.REPLACE = 0] = "REPLACE", FF[FF.DELETE = 64] = "DELETE", FF[FF.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", FF[FF.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", FF[FF.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", FF[FF.CLEAR = 10] = "CLEAR", FF[FF.REVERSE = 15] = "REVERSE", FF[FF.MOVE = 32] = "MOVE", FF[FF.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", FF[FF.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(oF || (oF = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const WF = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const FF = "colyseus.symbolRegistry",
        jF = WF[FF] || (WF[FF] = Object.create(null));
      Symbol.for = function(FF) {
        return jF[FF] || (jF[FF] = Symbol(FF))
      }, Symbol.keyFor = function(FF) {
        for (const pF in jF)
          if (jF[pF] === FF) return pF
      }
    }
    const tF = Symbol.for("$refId"),
      KF = "~track",
      zF = "~encoder",
      CF = "~decoder",
      qF = "~filter",
      gF = "~getByIndex",
      iF = "~deleteByIndex",
      lF = "~resyncPrune",
      sF = Symbol.for("$changes"),
      ZF = Symbol.for("$childType"),
      yF = Symbol.for("$proxyTarget"),
      JF = "~onEncodeEnd",
      RF = "~reset",
      DF = "~onDecodeEnd",
      hF = Symbol.for("$values"),
      bF = "~builder",
      OF = "~descriptors",
      YF = "~__encodeDescriptor",
      XF = "~encoders",
      QF = "~__numFields",
      mF = "~__refTypeFieldIndexes",
      IF = "~__viewFieldIndexes",
      MF = "$__fieldIndexesByViewTag",
      TF = "~__unreliableFieldIndexes",
      LF = "~__patchOnlyFieldIndexes",
      xF = "~__fullSyncSkipIndexes",
      fF = "~__fullStateOnlyFieldIndexes",
      aF = "~__streamFieldIndexes",
      VF = "~__streamPriorities";
    let EF;
    try {
      EF = new TextEncoder
    } catch (Wo) {}
    const dF = new ArrayBuffer(8),
      nF = new Int32Array(dF),
      BF = new Float32Array(dF),
      AF = new Float64Array(dF),
      UF = new BigInt64Array(dF),
      eF = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(FF, jF) {
        for (var pF = 0, HF = 0, oF = 0, vF = FF.length; oF < vF; oF++)(pF = FF.charCodeAt(oF)) < 128 ? HF += 1 : pF < 2048 ? HF += 2 : pF < 55296 || pF >= 57344 ? HF += 3 : (oF++, HF += 4);
        return HF
      };

    function GF(FF, jF, pF) {
      for (var HF = 0, oF = 0, vF = jF.length; oF < vF; oF++)(HF = jF.charCodeAt(oF)) < 128 ? FF[pF.offset++] = HF : HF < 2048 ? (FF[pF.offset] = 192 | HF >> 6, FF[pF.offset + 1] = 128 | 63 & HF, pF.offset += 2) : HF < 55296 || HF >= 57344 ? (FF[pF.offset] = 224 | HF >> 12, FF[pF.offset + 1] = 128 | HF >> 6 & 63, FF[pF.offset + 2] = 128 | 63 & HF, pF.offset += 3) : (oF++, HF = 65536 + ((1023 & HF) << 10 | 1023 & jF.charCodeAt(oF)), FF[pF.offset] = 240 | HF >> 18, FF[pF.offset + 1] = 128 | HF >> 12 & 63, FF[pF.offset + 2] = 128 | HF >> 6 & 63, FF[pF.offset + 3] = 128 | 63 & HF, pF.offset += 4)
    }

    function SF(FF, jF, pF) {
      FF[pF.offset++] = 255 & jF
    }

    function wF(FF, jF, pF) {
      FF[pF.offset++] = 255 & jF, FF[pF.offset++] = jF >> 8 & 255
    }

    function cF(FF, jF, pF) {
      FF[pF.offset++] = 255 & jF, FF[pF.offset++] = jF >> 8 & 255
    }

    function uF(FF, jF, pF) {
      FF[pF.offset++] = 255 & jF, FF[pF.offset++] = jF >> 8 & 255, FF[pF.offset++] = jF >> 16 & 255, FF[pF.offset++] = jF >> 24 & 255
    }

    function rF(FF, jF, pF) {
      const HF = jF >> 24,
        oF = jF >> 16,
        vF = jF >> 8,
        WF = jF;
      FF[pF.offset++] = 255 & WF, FF[pF.offset++] = 255 & vF, FF[pF.offset++] = 255 & oF, FF[pF.offset++] = 255 & HF
    }

    function kF(FF, jF, pF) {
      const HF = Math.floor(jF / Math.pow(2, 32));
      rF(FF, jF >>> 0, pF), rF(FF, HF, pF)
    }

    function PF(FF, jF, pF) {
      const HF = jF / Math.pow(2, 32) | 0;
      rF(FF, jF >>> 0, pF), rF(FF, HF, pF)
    }

    function NF(FF, jF, pF) {
      BF[0] = jF, uF(FF, nF[0], pF)
    }

    function Fj(FF, jF, pF) {
      AF[0] = jF, uF(FF, nF[0], pF), uF(FF, nF[1], pF)
    }
    const jj = {
        int8: SF,
        uint8: function(FF, jF, pF) {
          FF[pF.offset++] = 255 & jF
        },
        int16: wF,
        uint16: cF,
        int32: uF,
        uint32: rF,
        int64: kF,
        uint64: PF,
        bigint64: function(FF, jF, pF) {
          UF[0] = BigInt.asIntN(64, jF), uF(FF, nF[0], pF), uF(FF, nF[1], pF)
        },
        biguint64: function(FF, jF, pF) {
          UF[0] = BigInt.asIntN(64, jF), uF(FF, nF[0], pF), uF(FF, nF[1], pF)
        },
        float32: NF,
        float64: Fj,
        boolean: function(FF, jF, pF) {
          FF[pF.offset++] = jF ? 1 : 0
        },
        string: function(FF, jF, pF) {
          jF || (jF = "");
          let HF = eF(jF, "utf8"),
            oF = 0;
          if (HF < 32) FF[pF.offset++] = 160 | HF, oF = 1;
          else if (HF < 256) FF[pF.offset++] = 217, FF[pF.offset++] = HF, oF = 2;
          else if (HF < 65536) FF[pF.offset++] = 218, cF(FF, HF, pF), oF = 3;
          else {
            if (!(HF < 4294967296)) throw new Error("String too long");
            FF[pF.offset++] = 219, rF(FF, HF, pF), oF = 5
          }
          return GF(FF, jF, pF), oF + HF
        },
        number: function FF(jF, pF, HF) {
          return isNaN(pF) ? FF(jF, 0, HF) : isFinite(pF) ? pF !== (0 | pF) ? Math.abs(pF) <= 34028235e31 && (BF[0] = pF, Math.abs(Math.abs(BF[0]) - Math.abs(pF)) < 1e-4) ? (jF[HF.offset++] = 202, NF(jF, pF, HF), 5) : (jF[HF.offset++] = 203, Fj(jF, pF, HF), 9) : pF >= 0 ? pF < 128 ? (jF[HF.offset++] = 255 & pF, 1) : pF < 256 ? (jF[HF.offset++] = 204, jF[HF.offset++] = 255 & pF, 2) : pF < 65536 ? (jF[HF.offset++] = 205, cF(jF, pF, HF), 3) : pF < 4294967296 ? (jF[HF.offset++] = 206, rF(jF, pF, HF), 5) : (jF[HF.offset++] = 207, PF(jF, pF, HF), 9) : pF >= -32 ? (jF[HF.offset++] = 224 | pF + 32, 1) : pF >= -128 ? (jF[HF.offset++] = 208, SF(jF, pF, HF), 2) : pF >= -32768 ? (jF[HF.offset++] = 209, wF(jF, pF, HF), 3) : pF >= -2147483648 ? (jF[HF.offset++] = 210, uF(jF, pF, HF), 5) : (jF[HF.offset++] = 211, kF(jF, pF, HF), 9) : FF(jF, pF > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, HF)
        },
        utf8Write: GF,
        utf8Length: eF
      },
      pj = new ArrayBuffer(8),
      Hj = new Int32Array(pj),
      oj = new Float32Array(pj),
      vj = new Float64Array(pj),
      Wj = new BigUint64Array(pj),
      tj = new BigInt64Array(pj);

    function Kj(FF, jF, pF) {
      pF > FF.length - jF.offset && (pF = FF.length - jF.offset);
      for (var HF = "", oF = 0, vF = jF.offset, WF = jF.offset + pF; vF < WF; vF++) {
        var tF = FF[vF];
        if (0 !== (128 & tF))
          if (192 !== (224 & tF))
            if (224 !== (240 & tF)) {
              if (240 !== (248 & tF)) {
                console.error("decode.utf8Read(): Invalid byte " + tF + " at offset " + vF + ". Skip to end of string: " + (jF.offset + pF));
                break
              }(oF = (7 & tF) << 18 | (63 & FF[++vF]) << 12 | (63 & FF[++vF]) << 6 | 63 & FF[++vF]) >= 65536 ? (oF -= 65536, HF += String.fromCharCode(55296 + (oF >>> 10), 56320 + (1023 & oF))) : HF += String.fromCharCode(oF)
            } else HF += String.fromCharCode((15 & tF) << 12 | (63 & FF[++vF]) << 6 | 63 & FF[++vF]);
        else HF += String.fromCharCode((31 & tF) << 6 | 63 & FF[++vF]);
        else HF += String.fromCharCode(tF)
      }
      return jF.offset += pF, HF
    }

    function zj(FF, jF) {
      return Cj(FF, jF) << 24 >> 24
    }

    function Cj(FF, jF) {
      return FF[jF.offset++]
    }

    function qj(FF, jF) {
      return gj(FF, jF) << 16 >> 16
    }

    function gj(FF, jF) {
      return FF[jF.offset++] | FF[jF.offset++] << 8
    }

    function ij(FF, jF) {
      return FF[jF.offset++] | FF[jF.offset++] << 8 | FF[jF.offset++] << 16 | FF[jF.offset++] << 24
    }

    function lj(FF, jF) {
      return ij(FF, jF) >>> 0
    }

    function sj(FF, jF) {
      return Hj[0] = ij(FF, jF), oj[0]
    }

    function Zj(FF, jF) {
      return Hj[0] = ij(FF, jF), Hj[1] = ij(FF, jF), vj[0]
    }

    function yj(FF, jF) {
      const pF = lj(FF, jF);
      return ij(FF, jF) * Math.pow(2, 32) + pF
    }

    function Jj(FF, jF) {
      const pF = lj(FF, jF);
      return lj(FF, jF) * Math.pow(2, 32) + pF
    }
    const Rj = {
        utf8Read: Kj,
        int8: zj,
        uint8: Cj,
        int16: qj,
        uint16: gj,
        int32: ij,
        uint32: lj,
        float32: sj,
        float64: Zj,
        int64: yj,
        uint64: Jj,
        bigint64: function(FF, jF) {
          return Hj[0] = ij(FF, jF), Hj[1] = ij(FF, jF), tj[0]
        },
        biguint64: function(FF, jF) {
          return Hj[0] = ij(FF, jF), Hj[1] = ij(FF, jF), Wj[0]
        },
        boolean: function(FF, jF) {
          return Cj(FF, jF) > 0
        },
        string: function(FF, jF) {
          const pF = FF[jF.offset++];
          let HF;
          return pF < 192 ? HF = 31 & pF : 217 === pF ? HF = Cj(FF, jF) : 218 === pF ? HF = gj(FF, jF) : 219 === pF && (HF = lj(FF, jF)), Kj(FF, jF, HF)
        },
        number: function(FF, jF) {
          const pF = FF[jF.offset++];
          return pF < 128 ? pF : 202 === pF ? sj(FF, jF) : 203 === pF ? Zj(FF, jF) : 204 === pF ? Cj(FF, jF) : 205 === pF ? gj(FF, jF) : 206 === pF ? lj(FF, jF) : 207 === pF ? Jj(FF, jF) : 208 === pF ? zj(FF, jF) : 209 === pF ? qj(FF, jF) : 210 === pF ? ij(FF, jF) : 211 === pF ? yj(FF, jF) : pF > 223 ? -1 * (255 - pF + 1) : void 0
        },
        stringCheck: function(FF, jF) {
          const pF = FF[jF.offset];
          return pF < 192 && pF > 160 || 217 === pF || 218 === pF || 219 === pF
        }
      },
      Dj = {},
      hj = new Map;

    function bj(FF, jF) {
      jF.constructor && (Object.prototype.hasOwnProperty.call(jF, "constructor") && null == jF.constructor[Symbol.metadata] && vF(jF.constructor), hj.set(jF.constructor, FF), Dj[FF] = jF), jF.encode && (jj[FF] = jF.encode), jF.decode && (Rj[FF] = jF.decode)
    }

    function Oj(FF) {
      for (const jF in FF) bj(jF, FF[jF]);
      return FF => hH(FF)
    }
    const Yj = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function Xj() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function Qj(FF) {
      return FF._stream ??= Xj()
    }

    function mj(FF, jF, pF) {
      0 === jF.activeViews.size && Qj(FF).broadcastPending.add(pF)
    }

    function Ij(FF, jF, pF, HF) {
      const vF = FF._stream;
      if (void 0 === vF) return !0;
      let WF = !1;
      return vF.broadcastPending.delete(HF) ? WF = !0 : vF.sentBroadcast.delete(HF) && vF.broadcastDeletes.add(HF), jF.forEachActiveView((FF => {
        const jF = vF.pendingByView.get(FF.id);
        if (jF?.has(HF)) return jF.delete(HF), void(WF = !0);
        const tF = vF.sentByView.get(FF.id);
        if (tF?.has(HF)) {
          tF.delete(HF);
          let jF = FF.changes.get(pF);
          void 0 === jF && (jF = new Map, FF.changes.set(pF, jF)), jF.set(HF, oF.DELETE)
        }
      })), WF
    }

    function Mj(FF, jF) {
      const pF = FF._stream?.pendingByView;
      if (void 0 === pF) return !1;
      for (const [HF, oF] of pF)
        if (oF.size > 0 && void 0 !== jF.activeViews.get(HF)?.deref()) return !0;
      return !1
    }

    function Tj(FF) {
      const jF = FF._stream;
      return void 0 !== jF && (jF.broadcastPending.size > 0 || jF.broadcastDeletes.size > 0)
    }

    function Lj(FF, jF, pF) {
      const HF = Qj(FF);
      let oF = HF.pendingByView.get(jF);
      void 0 === oF && (oF = new Set, HF.pendingByView.set(jF, oF)), oF.add(pF)
    }

    function xj(FF, jF) {
      const pF = FF._stream;
      void 0 !== pF && (pF.pendingByView.delete(jF), pF.sentByView.delete(jF), pF.priorityByView?.delete(jF))
    }
    const fj = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function aj(FF) {
      if (null == FF || "object" !== typeof FF) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: jF,
        max: pF
      } = FF;
      if ("number" !== typeof jF || "number" !== typeof pF || !(pF > jF) || !Number.isFinite(jF) || !Number.isFinite(pF)) throw new Error(`t.quantized(): require finite min < max (got min=${jF}, max=${pF}).`);
      const HF = FF.bits ?? 16;
      if (8 !== HF && 16 !== HF && 32 !== HF) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${HF}).`);
      const oF = FF.mode ?? "clamp";
      if ("clamp" !== oF && "wrap" !== oF) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(oF)}).`);
      const vF = "wrap" === oF,
        WF = Math.pow(2, HF);
      return {
        min: jF,
        max: pF,
        bits: HF,
        wrap: vF,
        wire: fj[HF],
        range: pF - jF,
        span: vF ? WF : jF === -pF ? WF - 2 : WF - 1
      }
    }

    function Vj(FF) {
      return null !== FF && "object" === typeof FF && void 0 !== FF.quantized
    }

    function Ej(FF, jF) {
      if (FF.wrap) {
        if (!Number.isFinite(jF)) return 0;
        const pF = FF.range;
        let HF = (jF - FF.min) % pF;
        HF < 0 && (HF += pF);
        const oF = FF.span;
        return Math.floor(HF / pF * oF + .5) % oF
      }
      if (jF !== jF) return 0;
      const pF = jF < FF.min ? FF.min : jF > FF.max ? FF.max : jF;
      return Math.floor((pF - FF.min) / FF.range * FF.span + .5)
    }

    function dj(FF, jF) {
      return FF.min + jF / FF.span * FF.range
    }

    function nj(FF) {
      const jF = jj[FF.wire];
      return (pF, HF, oF) => jF(pF, Ej(FF, HF), oF)
    }
    class Bj {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(FF) {
        const jF = Object.getPrototypeOf(FF);
        if (jF !== MH) {
          let pF = Bj.inheritedTypes.get(jF);
          pF || (pF = new Set, Bj.inheritedTypes.set(jF, pF)), pF.add(FF)
        }
      }
      static cache(FF) {
        let jF = Bj.cachedContexts.get(FF);
        return jF || (jF = new Bj(FF), Bj.cachedContexts.set(FF, jF)), jF
      }
      constructor(FF) {
        FF && this.discoverTypes(FF)
      }
      has(FF) {
        return this.schemas.has(FF)
      }
      get(FF) {
        return this.types[FF]
      }
      add(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(FF) && (this.types[jF] = FF, null == FF[Symbol.metadata] && cj.initialize(FF), this.schemas.set(FF, jF), !0)
      }
      getTypeId(FF) {
        return this.schemas.get(FF)
      }
      discoverTypes(FF) {
        if (!this.add(FF)) return;
        Bj.inheritedTypes.get(FF)?.forEach((FF => {
          this.discoverTypes(FF)
        }));
        let jF = FF;
        for (;
          (jF = Object.getPrototypeOf(jF)) && jF !== MH && jF !== Function.prototype;) this.discoverTypes(jF);
        const pF = FF[Symbol.metadata];
        (pF[IF] || pF[aF]) && (this.hasFilters = !0);
        for (const HF in pF) {
          const FF = pF[HF].type;
          if ("string" !== typeof FF && !Vj(FF))
            if ("function" === typeof FF) this.discoverTypes(FF);
            else {
              const jF = Object.values(FF)[0];
              if ("string" === typeof jF) continue;
              this.discoverTypes(jF)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function Aj(FF) {
      const jF = ej(FF);
      return jF ? {
        complexTypeKlass: Dj[jF],
        childType: FF[jF]
      } : {
        complexTypeKlass: !1,
        childType: FF
      }
    }

    function Uj(FF, jF) {
      const pF = Gj(FF),
        HF = ej(pF),
        oF = HF && ej(pF[HF]);
      if (oF) throw new Error(`${jF?`${jF}: `:""}@colyseus/schema: nested collections are not supported ("${HF}" of "${oF}"). Collections can only hold primitive types or Schema classes, wrap the inner ${oF} in a Schema class.`);
      return pF
    }

    function ej(FF) {
      return "object" === typeof FF && null !== FF ? Object.keys(FF).find((FF => void 0 !== Dj[FF])) : void 0
    }

    function Gj(FF) {
      if ("object" !== typeof FF || null === FF) return FF;
      if (Array.isArray(FF)) return {
        array: Gj(FF[0])
      };
      const jF = function(FF) {
        const jF = Object.keys(FF),
          pF = jF.filter((FF => /\d+/.test(FF)));
        if (pF.length > 0 && pF.length === jF.length / 2 && FF[FF[pF[0]]] == pF[0]) return "number";
        if (jF.length > 0 && jF.every((jF => FF[jF] === jF))) return "string"
      }(FF);
      if (jF) return jF;
      if (Vj(FF)) return "string" === typeof FF.quantized.wire ? FF : {
        quantized: aj(FF.quantized)
      };
      if (void 0 !== FF.type) return Gj(FF.type);
      const pF = ej(FF);
      return pF && (FF[pF] = Gj(FF[pF])), FF
    }
    const Sj = [mF, TF, LF, xF, fF, aF, XF];

    function wj(FF, jF, pF) {
      FF[jF] || Object.defineProperty(FF, jF, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), FF[jF].push(pF)
    }
    const cj = {
        addField(FF, jF, pF, HF, oF) {
          if (jF >= 63) throw new Error(`Can't define field '${pF}'.\nSchema instances may only have up to 63 fields.`);
          FF[jF] = Object.assign(FF[jF] || {}, {
            type: HF,
            index: jF,
            name: pF
          }), Object.defineProperty(FF, OF, {
            value: FF[OF] || {},
            enumerable: !1,
            configurable: !0
          }), FF[OF][pF] = oF || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(FF, QF, {
            value: jF,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(FF, pF, {
            value: jF,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof FF[jF].type || Vj(FF[jF].type) || (void 0 === FF[mF] && Object.defineProperty(FF, mF, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), FF[mF].push(jF));
          const vF = FF[jF].type;
          if (vF && "object" === typeof vF && void 0 !== vF.stream) {
            if (void 0 !== vF.array) throw new Error(Yj);
            FF[jF].stream = !0, FF[aF] || Object.defineProperty(FF, aF, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), FF[aF].includes(jF) || FF[aF].push(jF);
            const oF = HF?.priority;
            "function" === typeof oF && cj.setStreamPriority(FF, pF, oF)
          }
        },
        setTag(FF, jF, pF) {
          const HF = FF[jF];
          if (FF[HF].tag = pF, FF[IF] || (Object.defineProperty(FF, IF, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(FF, MF, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), FF[IF].push(HF), pF < 0) FF[MF][pF] || (FF[MF][pF] = []), FF[MF][pF].push(HF);
          else
            for (let oF = pF; oF > 0; oF &= oF - 1) {
              const jF = oF & -oF;
              FF[MF][jF] || (FF[MF][jF] = []), FF[MF][jF].push(HF)
            }
        },
        setUnreliable(FF, jF) {
          const pF = FF[jF];
          if ("string" !== typeof FF[pF].type) throw new Error(`@unreliable cannot be applied to ref-type field "${jF}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          FF[pF].unreliable = !0, FF[TF] || Object.defineProperty(FF, TF, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), FF[TF].push(pF)
        },
        setPatchOnly(FF, jF) {
          const pF = FF[jF];
          if (FF[pF].fullStateOnly) throw new Error(`field "${jF}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          FF[pF].patchOnly = !0, wj(FF, LF, pF), wj(FF, xF, pF)
        },
        setDeprecated(FF, jF) {
          const pF = FF[jF];
          FF[pF].deprecated = !0, wj(FF, xF, pF), Object.defineProperty(FF, pF, {
            value: FF[pF],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(FF, jF) {
          const pF = FF[jF];
          if (FF[pF].patchOnly) throw new Error(`field "${jF}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          FF[pF].fullStateOnly = !0, wj(FF, fF, pF)
        },
        setStream(FF, jF) {
          const pF = FF[jF];
          FF[pF].stream = !0, FF[aF] || Object.defineProperty(FF, aF, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), FF[aF].push(pF)
        },
        setStreamPriority(FF, jF, pF) {
          const HF = FF[jF];
          FF[VF] || Object.defineProperty(FF, VF, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), FF[VF][HF] = pF
        },
        getStreamPriority: (FF, jF) => FF?.[VF]?.[jF],
        defineField(FF, jF, pF, HF, oF) {
          const vF = Uj(oF, `${FF.name}.${HF}`),
            {
              complexTypeKlass: WF,
              childType: tF
            } = Aj(vF);
          cj.addField(jF, pF, HF, vF, OH(HF, pF, tF, WF)), jF[OF][HF] && Object.defineProperty(FF.prototype, HF, jF[OF][HF]), ("string" === typeof vF || Vj(vF)) && (jF[XF] || Object.defineProperty(jF, XF, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), jF[XF][pF] = "string" === typeof vF ? jj[vF] : nj(vF.quantized))
        },
        setFields(FF, jF) {
          const pF = FF.prototype.constructor;
          Bj.register(pF);
          const HF = Object.getPrototypeOf(pF),
            oF = HF && HF[Symbol.metadata],
            vF = cj.initialize(pF);
          pF[KF] || (pF[KF] = MH[KF]), pF[zF] || (pF[zF] = MH[zF]), pF[CF] || (pF[CF] = MH[CF]), pF.prototype.toJSON || (pF.prototype.toJSON = MH.prototype.toJSON);
          let WF = vF[QF] ?? (oF && oF[QF]) ?? -1;
          WF++, vF[XF] || Object.defineProperty(vF, XF, {
            value: oF?.[XF] ? [...oF[XF]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const tF in jF) {
            if (void 0 !== vF[tF]) throw new Error(`@colyseus/schema: Duplicate '${tF}' definition on '${pF.name||"(anonymous)"}'.`);
            cj.defineField(pF, vF, WF, tF, jF[tF]), WF++
          }
          return FF
        },
        isDeprecated: (FF, jF) => !0 === FF[jF].deprecated,
        initialize(FF) {
          const jF = Object.getPrototypeOf(FF),
            pF = jF[Symbol.metadata];
          let HF = FF[Symbol.metadata] ?? Object.create(null);
          if (jF !== MH && HF === pF && (HF = Object.create(null), pF)) {
            Object.setPrototypeOf(HF, pF), Object.defineProperty(HF, QF, {
              value: pF[QF],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== pF[IF] && (Object.defineProperty(HF, IF, {
              value: [...pF[IF]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(HF, MF, {
              value: {
                ...pF[MF]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const FF of Sj) {
              const jF = pF[FF];
              void 0 !== jF && Object.defineProperty(HF, FF, {
                value: [...jF],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(HF, OF, {
              value: {
                ...pF[OF]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(FF, Symbol.metadata, {
            value: HF,
            writable: !1,
            configurable: !0
          }), HF
        },
        isValidInstance: FF => FF.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(FF.constructor[Symbol.metadata], QF),
        getFields(FF) {
          const jF = FF[Symbol.metadata],
            pF = {};
          for (let HF = 0; HF <= jF[QF]; HF++) pF[jF[HF].name] = jF[HF].type;
          return pF
        },
        hasViewTagAtIndex: (FF, jF) => FF?.[IF]?.includes(jF),
        hasUnreliableAtIndex: (FF, jF) => FF?.[TF]?.includes(jF),
        hasPatchOnlyAtIndex: (FF, jF) => FF?.[LF]?.includes(jF),
        hasFullStateOnlyAtIndex: (FF, jF) => FF?.[fF]?.includes(jF),
        hasStreamAtIndex: (FF, jF) => FF?.[aF]?.includes(jF)
      },
      uj = (FF, jF, pF) => FF(jF, pF);
    class rj {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(FF) {
        this.ops = new Uint8Array(Math.max(FF + 1, 1))
      }
      record(FF, jF) {
        const pF = this.ops[FF];
        0 === pF ? this.ops[FF] = jF : (pF === oF.DELETE || pF === oF.ADD && jF === oF.DELETE_AND_ADD) && (this.ops[FF] = oF.DELETE_AND_ADD), FF < 32 ? this.dirtyLow |= 1 << FF : this.dirtyHigh |= 1 << FF - 32
      }
      recordDelete(FF, jF) {
        this.ops[FF] = jF, FF < 32 ? this.dirtyLow |= 1 << FF : this.dirtyHigh |= 1 << FF - 32
      }
      recordRaw(FF, jF) {
        this.record(FF, jF)
      }
      operationAt(FF) {
        const jF = this.ops[FF];
        return 0 === jF ? void 0 : jF
      }
      setOperationAt(FF, jF) {
        this.ops[FF] = jF
      }
      forEach(FF) {
        this.forEachWithCtx(FF, uj)
      }
      forEachWithCtx(FF, jF) {
        let pF = this.dirtyLow,
          HF = this.dirtyHigh;
        const oF = this.ops;
        for (; 0 !== pF;) {
          const HF = pF & -pF,
            vF = 31 - Math.clz32(HF);
          pF ^= HF, jF(FF, vF, oF[vF])
        }
        for (; 0 !== HF;) {
          const pF = HF & -HF,
            vF = 31 - Math.clz32(pF) + 32;
          HF ^= pF, jF(FF, vF, oF[vF])
        }
      }
      size() {
        return Pj(this.dirtyLow) + Pj(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class kj {
      Pl = new Map;
      pureOps = [];
      record(FF, jF) {
        const pF = this.Pl.get(FF);
        void 0 === pF ? this.Pl.set(FF, jF) : (pF === oF.DELETE || pF === oF.ADD && jF === oF.DELETE_AND_ADD) && this.Pl.set(FF, oF.DELETE_AND_ADD)
      }
      recordDelete(FF, jF) {
        this.Pl.set(FF, jF)
      }
      recordRaw(FF, jF) {
        this.Pl.set(FF, jF)
      }
      recordPure(FF) {
        this.pureOps.push([this.Pl.size, FF])
      }
      operationAt(FF) {
        return this.Pl.get(FF)
      }
      setOperationAt(FF, jF) {
        this.Pl.has(FF) && this.Pl.set(FF, jF)
      }
      forEach(FF) {
        this.forEachWithCtx(FF, uj)
      }
      forEachWithCtx(FF, jF) {
        const pF = this.pureOps;
        if (pF.length > 0) {
          let HF = 0,
            oF = 0;
          for (const [vF, WF] of this.Pl) {
            for (; HF < pF.length && pF[HF][0] <= oF;) {
              const oF = pF[HF++][1];
              jF(FF, -oF, oF)
            }
            jF(FF, vF, WF), oF++
          }
          for (; HF < pF.length;) {
            const oF = pF[HF++][1];
            jF(FF, -oF, oF)
          }
        } else
          for (const [HF, oF] of this.Pl) jF(FF, HF, oF)
      }
      size() {
        return this.Pl.size + this.pureOps.length
      }
      has() {
        return this.Pl.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.Pl.clear(), this.pureOps.length = 0
      }
      shift(FF) {
        const jF = new Map;
        for (const [pF, HF] of this.Pl) jF.set(pF + FF, HF);
        this.Pl = jF
      }
    }

    function Pj(FF) {
      return 16843009 * ((FF = (858993459 & (FF -= FF >>> 1 & 1431655765)) + (FF >>> 2 & 858993459)) + (FF >>> 4) & 252645135) >>> 24
    }

    function Nj(FF) {
      if (void 0 === FF) return 0;
      let jF = 0;
      for (let pF = 0, HF = FF.length; pF < HF; pF++) {
        const HF = FF[pF];
        HF < 32 && (jF |= 1 << HF)
      }
      return jF
    }

    function Fp(FF) {
      const jF = FF.constructor;
      if (Object.prototype.hasOwnProperty.call(jF, YF)) return jF[YF];
      const pF = jF[Symbol.metadata],
        HF = cj.isValidInstance(FF),
        oF = (pF?.[IF]?.length ?? 0) > 0,
        vF = function(FF) {
          const jF = [],
            pF = [],
            HF = [],
            oF = [],
            vF = FF?.[QF];
          if (void 0 === vF) return {
            names: jF,
            types: pF,
            tags: HF,
            encoders: oF
          };
          const WF = FF[XF];
          for (let tF = 0; tF <= vF; tF++) {
            const vF = FF[tF];
            void 0 !== vF ? (jF[tF] = vF.name, pF[tF] = vF.type, HF[tF] = vF.tag, oF[tF] = WF?.[tF]) : (jF[tF] = void 0, pF[tF] = void 0, HF[tF] = void 0, oF[tF] = void 0)
          }
          return {
            names: jF,
            types: pF,
            tags: HF,
            encoders: oF
          }
        }(pF),
        WF = HF && !oF ? void 0 : jF[qF],
        tF = {
          encoder: jF[zF],
          filter: WF,
          metadata: pF,
          isSchema: HF,
          filterBitmask: HF ? Nj(pF?.[IF]) : 0,
          hasAnyFullStateOnly: (pF?.[fF]?.length ?? 0) > 0,
          hasAnyUnreliable: (pF?.[TF]?.length ?? 0) > 0,
          hasAnyStream: (pF?.[aF]?.length ?? 0) > 0,
          hasAnyView: oF,
          fullStateOnlyBitmask: Nj(pF?.[fF]),
          unreliableBitmask: Nj(pF?.[TF]),
          streamBitmask: Nj(pF?.[aF]),
          names: vF.names,
          types: vF.types,
          tags: vF.tags,
          encoders: vF.encoders
        };
      return Object.defineProperty(jF, YF, {
        value: tF,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), tF
    }

    function jp(FF, jF) {
      if (void 0 !== FF.parentRef && jF(FF.parentRef, FF._parentIndex)) return !0;
      for (let pF = FF.extraParents; void 0 !== pF; pF = pF.next)
        if (jF(pF.ref, pF.index)) return !0;
      return !1
    }
    const pp = (FF, jF) => {
        FF.isFieldUnreliable(jF) ? FF.ensureUnreliableRecorder().record(jF, oF.ADD) : FF.record(jF, oF.ADD)
      },
      Hp = (FF, jF) => FF(jF);

    function op(FF, jF, pF) {
      const HF = FF.refTarget;
      if (void 0 !== HF[ZF]) {
        if (FF.isPatchOnly) return;
        if (Array.isArray(HF.items)) {
          const FF = HF.items;
          for (let HF = 0, oF = FF.length; HF < oF; HF++) void 0 !== FF[HF] && pF(jF, HF)
        } else if (void 0 !== HF.journal)
          for (const [FF, oF] of HF.journal.keyByIndex) HF.$items.has(oF) && pF(jF, FF);
        else if (void 0 !== HF.$items)
          for (const FF of HF.$items.keys()) pF(jF, FF)
      } else {
        const oF = FF.metadata;
        if (!oF) return;
        const vF = oF[QF] ?? -1,
          WF = oF[xF],
          tF = FF.encDescriptor.names;
        for (let FF = 0; FF <= vF; FF++) {
          const oF = tF[FF];
          if (void 0 === oF) continue;
          if (WF && WF.includes(FF)) continue;
          const vF = HF[oF];
          void 0 !== vF && null !== vF && pF(jF, FF)
        }
      }
    }

    function vp(FF, jF, pF, HF) {
      ! function(FF, jF, pF) {
        if (!jF) return;
        const HF = jF[sF],
          oF = !HF._isSchema;
        let vF;
        oF ? (jF = HF.parent, pF = HF.parentIndex, vF = jF?.[sF].metadata) : vF = HF.metadata;
        const WF = (vF?.[LF]?.includes(pF) ? Yp : 0) | (vF?.[fF]?.includes(pF) ? Xp : 0),
          tF = HF.flags & Ip | WF,
          KF = FF.flags;
        FF.flags = KF | tF;
        tF & ~KF & Xp && (FF.reset(), FF.unreliableRecorder?.reset());
        const zF = FF.root?.types;
        if (!zF?.hasFilters) return;
        const CF = vF?.[IF]?.includes(pF) ?? !1,
          qF = vF?.[aF]?.includes(pF) ?? !1,
          gF = HF.isFiltered || CF || qF;
        if (FF.isFiltered = gF, qF && !oF) {
          FF.isStreamCollection = !0;
          const jF = Qj(FF.ref);
          if (void 0 === jF.priority) {
            const FF = cj.getStreamPriority(vF, pF);
            void 0 !== FF && (jF.priority = FF)
          }
          FF.root?.registerStream(FF.ref)
        }
        if (gF) {
          const jF = tp(FF);
          FF.isVisibilitySharedWithParent = HF.isFiltered && jF && !qF && (!CF || oF && vF[pF].tag !== sH)
        }
      }(FF, jF, pF), FF.isFullStateOnly || (FF.has() && FF.root?.enqueueChangeTree(FF), FF.unreliableRecorder?.has() && FF.root?.enqueueUnreliable(FF), FF.has() || FF.unreliableRecorder?.has() || FF.root?.enqueueChangeTree(FF))
    }

    function Wp(FF) {
      const jF = FF.pendingFilterRefresh;
      for (let pF = 0; pF < jF.length; pF++) {
        const FF = jF[pF];
        0 !== (FF.flags & mp) && Kp(FF)
      }
      jF.length = 0
    }

    function tp(FF) {
      return FF._isSchema || "string" !== typeof FF.refTarget[ZF]
    }

    function Kp(FF) {
      FF.flags &= ~mp;
      const jF = FF.root;
      if (void 0 === jF || void 0 === FF.parentRef) return;
      const pF = tp(FF);
      let HF = ip(FF, FF.parentRef, FF._parentIndex, pF);
      for (let vF = FF.extraParents; void 0 !== vF && HF !== gp; vF = vF.next) HF |= ip(FF, vF.ref, vF.index, pF);
      if (0 === HF) return;
      FF.isVisibilitySharedWithParent = 0 !== (HF & qp);
      const oF = 0 === (HF & Cp);
      oF !== FF.isFiltered && (FF.isFiltered = oF, oF || FF.isFullStateOnly || (FF.forEachLiveWithCtx(FF, pp), FF.has() && jF.enqueueChangeTree(FF), FF.unreliableRecorder?.has() && jF.enqueueUnreliable(FF)), FF.forEachChildWithCtx(FF, lp))
    }
    const zp = 1,
      Cp = 2,
      qp = 4,
      gp = zp | Cp | qp;

    function ip(FF, jF, pF, HF) {
      const oF = jF[sF];
      if (oF.root !== FF.root || ! function(FF, jF, pF) {
          const HF = jF.refTarget;
          if (jF.isArray) {
            const jF = HF.items,
              oF = jF[pF];
            if (void 0 !== oF && oF[sF] === FF) return !0;
            for (let pF = 0, HF = jF.length; pF < HF; pF++) {
              const HF = jF[pF];
              if (void 0 !== HF && HF[sF] === FF) return !0
            }
            return !1
          }
          const oF = jF.getValue(pF);
          return void 0 !== oF && oF[sF] === FF
        }(FF, oF, pF)) return 0;
      oF.flags & mp && Kp(oF);
      let vF = zp;
      if (oF._isSchema) {
        void 0 !== oF.encDescriptor.tags[pF] || oF.isFieldStream(pF) || (oF.isFiltered ? HF && (vF |= qp) : vF |= Cp)
      } else if (oF.isFiltered) {
        if (HF && !oF.isStreamCollection) {
          const FF = oF.parent?.[sF];
          (FF?._isSchema ? FF.encDescriptor.tags[oF.parentIndex] : void 0) !== sH && (vF |= qp)
        }
      } else vF |= Cp;
      return vF
    }
    const lp = (FF, jF, pF) => {
      Kp(jF)
    };

    function sp(FF, jF, pF, HF) {
      if (FF.addParent(jF, HF), !pF) return;
      const oF = pF.add(FF);
      pF !== FF.root && (FF.root = pF, vp(FF, jF, HF));
      const vF = jF?.[sF];
      if (void 0 !== vF && void 0 !== vF.subscribedViews && void 0 !== jF[ZF] && function(FF, jF, pF, HF) {
          const oF = FF.subscribedViews;
          if (void 0 === oF) return;
          const vF = FF.isStreamCollection,
            WF = vF ? FF.ref : void 0,
            tF = vF ? void 0 : pF[sF];
          for (let KF = 0, zF = oF.length; KF < zF; KF++) {
            let FF = oF[KF];
            for (; 0 !== FF;) {
              const pF = FF & -FF;
              FF ^= pF;
              const zF = 32 * KF + (31 - Math.clz32(pF)),
                CF = HF.activeViews.get(zF),
                qF = CF?.deref();
              void 0 !== qF ? vF ? Lj(WF, zF, jF) : void 0 !== tF && qF.markVisible(tF) : oF[KF] &= ~pF
            }
          }
        }(vF, HF, FF.ref, pF), oF) {
        let jF = Rp[Dp];
        void 0 === jF && (jF = {
          parentRef: void 0,
          root: void 0
        }, Rp[Dp] = jF), jF.parentRef = FF.ref, jF.root = pF, Dp++, yp(FF, jF, hp), Dp--
      }
    }

    function Zp(FF, jF, pF) {
      FF(jF, pF)
    }

    function yp(FF, jF, pF) {
      const HF = FF.refTarget;
      if (HF[ZF]) {
        if ("string" !== typeof HF[ZF]) {
          const FF = HF.items;
          if (void 0 !== FF)
            for (let HF = 0, oF = FF.length; HF < oF; HF++) {
              const oF = FF[HF];
              oF && pF(jF, oF[sF], HF)
            } else {
              const FF = HF.$items,
                oF = HF._collectionIndexes;
              for (const HF of FF.keys()) {
                const vF = FF.get(HF);
                vF && pF(jF, vF[sF], oF?.[HF] ?? HF)
              }
            }
        }
      } else {
        const oF = FF.metadata,
          vF = oF?.[mF];
        if (!vF) return;
        const WF = FF.encDescriptor.names;
        for (let FF = 0, tF = vF.length; FF < tF; FF++) {
          const oF = vF[FF],
            tF = HF[WF[oF]];
          tF && pF(jF, tF[sF], oF)
        }
      }
    }

    function Jp(FF, jF, pF) {
      jF.root !== FF ? jF.setRoot(FF) : FF.add(jF)
    }
    const Rp = [];
    let Dp = 0;

    function hp(FF, jF, pF) {
      if (jF.root === FF.root) return FF.root.add(jF), void FF.root.moveNextToParent(jF);
      jF.setParent(FF.parentRef, FF.root, pF)
    }

    function bp(FF, jF, pF) {
      const HF = (3 & pF) << 3;
      return pF < 4 ? FF >>> HF & 255 : jF >>> HF & 255
    }
    const Op = (FF, jF, pF) => FF(jF, pF);
    const Yp = 16,
      Xp = 32,
      Qp = 128,
      mp = 256,
      Ip = Yp | Xp;
    class Mp {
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
      set isFiltered(FF) {
        this.flags = FF ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(FF) {
        this.flags = FF ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(FF) {
        this.flags = FF ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(FF) {
        this.flags = FF ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & Yp)
      }
      set isPatchOnly(FF) {
        this.flags = FF ? this.flags | Yp : this.flags & ~Yp
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & Xp)
      }
      set isFullStateOnly(FF) {
        this.flags = FF ? this.flags | Xp : this.flags & ~Xp
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(FF) {
        this.flags = FF ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & Qp)
      }
      set needsRestage(FF) {
        this.flags = FF ? this.flags | Qp : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new rj(this.metadata?.[QF] ?? 0) : new kj), this.unreliableRecorder
      }
      isFieldUnreliable(FF) {
        const jF = this.encDescriptor;
        return !!jF.hasAnyUnreliable && (FF < 32 ? 0 !== (jF.unreliableBitmask & 1 << FF) : cj.hasUnreliableAtIndex(this.metadata, FF))
      }
      isFieldFullStateOnly(FF) {
        if (this.isFullStateOnly) return !0;
        const jF = this.encDescriptor;
        return !!jF.hasAnyFullStateOnly && (FF < 32 ? 0 !== (jF.fullStateOnlyBitmask & 1 << FF) : cj.hasFullStateOnlyAtIndex(this.metadata, FF))
      }
      isFieldStream(FF) {
        const jF = this.encDescriptor;
        return !!jF.hasAnyStream && (FF < 32 ? 0 !== (jF.streamBitmask & 1 << FF) : cj.hasStreamAtIndex(this.metadata, FF))
      }
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        this.ref = FF, this.refTarget = jF;
        const pF = Fp(FF);
        this.encDescriptor = pF, this.metadata = pF.metadata;
        const HF = pF.isSchema;
        if (this._isSchema = HF, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, HF) {
          const FF = this.metadata?.[QF] ?? 0;
          FF > 7 && (this.ops = new Uint8Array(FF + 1))
        } else this.collDirty = new Map
      }
      _opAt(FF) {
        const jF = this.ops;
        if (void 0 !== jF) return jF[FF];
        const pF = (3 & FF) << 3;
        return FF < 4 ? this.opsLow >>> pF & 255 : this.opsHigh >>> pF & 255
      }
      _opPut(FF, jF) {
        const pF = this.ops;
        if (void 0 !== pF) return void(pF[FF] = jF);
        const HF = (3 & FF) << 3,
          oF = ~(255 << HF);
        FF < 4 ? this.opsLow = this.opsLow & oF | jF << HF : this.opsHigh = this.opsHigh & oF | jF << HF
      }
      _markDirty(FF) {
        FF < 32 ? this.dirtyLow |= 1 << FF : this.dirtyHigh |= 1 << FF - 32
      }
      record(FF, jF) {
        if (this._isSchema) {
          const pF = this._opAt(FF);
          0 === pF ? this._opPut(FF, jF) : (pF === oF.DELETE || pF === oF.ADD && jF === oF.DELETE_AND_ADD) && this._opPut(FF, oF.DELETE_AND_ADD), this._markDirty(FF)
        } else {
          const pF = this.collDirty,
            HF = pF.get(FF);
          let vF;
          vF = void 0 === HF ? jF : HF === oF.DELETE || HF === oF.ADD && jF === oF.DELETE_AND_ADD ? oF.DELETE_AND_ADD : HF, pF.set(FF, vF)
        }
      }
      recordDelete(FF, jF) {
        this._isSchema ? (this._opPut(FF, jF), this._markDirty(FF)) : this.collDirty.set(FF, jF)
      }
      recordRaw(FF, jF) {
        this._isSchema ? (this._opPut(FF, jF), this._markDirty(FF)) : this.collDirty.set(FF, jF)
      }
      recordPure(FF) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, FF])
      }
      operationAt(FF) {
        if (this._isSchema) {
          const jF = this._opAt(FF);
          return 0 === jF ? void 0 : jF
        }
        return this.collDirty.get(FF)
      }
      setOperationAt(FF, jF) {
        if (this._isSchema) this._opPut(FF, jF);
        else {
          const pF = this.collDirty;
          pF.has(FF) && pF.set(FF, jF)
        }
      }
      forEach(FF) {
        this.forEachWithCtx(FF, Op)
      }
      forEachWithCtx(FF, jF) {
        if (this._isSchema) {
          let pF = this.dirtyLow,
            HF = this.dirtyHigh;
          const oF = this.ops;
          if (void 0 !== oF) {
            for (; 0 !== pF;) {
              const HF = pF & -pF,
                vF = 31 - Math.clz32(HF);
              pF ^= HF, jF(FF, vF, oF[vF])
            }
            for (; 0 !== HF;) {
              const pF = HF & -HF,
                vF = 31 - Math.clz32(pF) + 32;
              HF ^= pF, jF(FF, vF, oF[vF])
            }
          } else {
            const HF = this.opsLow,
              oF = this.opsHigh;
            for (; 0 !== pF;) {
              const vF = pF & -pF,
                WF = 31 - Math.clz32(vF);
              pF ^= vF, jF(FF, WF, bp(HF, oF, WF))
            }
          }
          return
        }
        const pF = this.collDirty,
          HF = this.collPureOps;
        if (void 0 !== HF && HF.length > 0) {
          let oF = 0,
            vF = 0;
          for (const [WF, tF] of pF) {
            for (; oF < HF.length && HF[oF][0] <= vF;) {
              const pF = HF[oF++][1];
              jF(FF, -pF, pF)
            }
            jF(FF, WF, tF), vF++
          }
          for (; oF < HF.length;) {
            const pF = HF[oF++][1];
            jF(FF, -pF, pF)
          }
        } else
          for (const [oF, vF] of pF) jF(FF, oF, vF)
      }
      size() {
        return this._isSchema ? Pj(this.dirtyLow) + Pj(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(FF, jF) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const pF = this.collDirty,
          HF = new Map,
          vF = !this.paused && !this.isFullStateOnly;
        if (FF > 0)
          for (const [oF, WF] of pF) oF < FF && HF.set(oF, WF);
        if (vF)
          for (let WF = 0; WF < jF; WF++) HF.set(FF + WF, oF.ADD);
        for (const [oF, WF] of pF) oF >= FF && HF.set(oF + jF, WF);
        this.collDirty = HF, vF && this.root?.enqueueChangeTree(this)
      }
      removeAt(FF, jF) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const pF = this.collDirty,
          HF = FF + jF;
        let oF = !1;
        for (const WF of pF.keys())
          if (WF >= HF) {
            oF = !0;
            break
          } if (!oF) {
          for (let jF = FF; jF < HF; jF++) pF.delete(jF);
          return
        }
        const vF = new Map;
        for (const [WF, tF] of pF) WF < FF ? vF.set(WF, tF) : WF >= HF && vF.set(WF - jF, tF);
        this.collDirty = vF
      }
      unshift(FF) {
        this.insertAt(0, FF)
      }
      setRoot(FF) {
        ! function(FF, jF) {
          FF.root = jF;
          const pF = jF.add(FF);
          vp(FF, FF.parent, FF.parentIndex), pF && yp(FF, jF, Jp)
        }(this, FF)
      }
      setParent(FF, jF, pF) {
        sp(this, FF, jF, pF)
      }
      forEachChild(FF) {
        yp(this, FF, Zp)
      }
      forEachChildWithCtx(FF, jF) {
        yp(this, FF, jF)
      }
      forEachLive(FF) {
        op(this, FF, Hp)
      }
      forEachLiveWithCtx(FF, jF) {
        op(this, FF, jF)
      }
      operation(FF) {
        this.paused || this.isFullStateOnly || (this.recordPure(FF), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(FF, jF, pF) {
        if (!this.paused && !this.isFieldFullStateOnly(FF)) {
          if (this.isFieldUnreliable(FF) && !this.isNew) {
            const HF = this.ensureUnreliableRecorder();
            return pF ? HF.recordRaw(FF, jF) : HF.record(FF, jF), void this.root?.enqueueUnreliable(this)
          }
          pF ? this.recordRaw(FF, jF) : this.record(FF, jF), this.root?.enqueueChangeTree(this)
        }
      }
      change(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF.ADD;
        this._routeAndRecord(FF, jF, !1)
      }
      indexedOperation(FF, jF) {
        this._routeAndRecord(FF, jF, !0)
      }
      getChange(FF) {
        return this.operationAt(FF)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(FF) {
        const jF = this.paused;
        this.paused = !0;
        try {
          return FF()
        } finally {
          this.paused = jF
        }
      }
      markDirty(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF.ADD;
        const pF = this.paused;
        this.paused = !1;
        try {
          this.change(FF, jF)
        } finally {
          this.paused = pF
        }
      }
      getValue(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[gF](FF, jF)
      }
      delete(FF, jF) {
        if (void 0 === FF) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${FF}'`)
          } catch (Wo) {
            console.warn(Wo)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(FF)) return this.getValue(FF);
        const pF = this.isFieldUnreliable(FF) && !this.isNew;
        pF ? this.ensureUnreliableRecorder().recordDelete(FF, jF ?? oF.DELETE) : this.recordDelete(FF, jF ?? oF.DELETE);
        const HF = this.getValue(FF);
        return HF && HF[sF] && this.root?.remove(HF[sF]), pF ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), HF
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[JF]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[JF]?.()
      }
      discard() {
        this._isSchema || this.refTarget[JF]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const FF = FF => {
          if (FF < 0) return;
          const jF = this.getValue(FF);
          jF && jF[sF] && jF[sF].discardAll()
        };
        this.forEach(FF), this.unreliableRecorder?.forEach(FF), this.discard()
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
      addParent(FF, jF) {
        ! function(FF, jF, pF) {
          if (FF.parentRef) {
            if (FF.parentRef[sF] === jF[sF]) return void(FF._parentIndex = pF);
            if (jp(FF, ((FF, pF) => FF[sF] === jF[sF]))) return void(FF._parentIndex = pF)
          }
          void 0 === FF.parentRef ? (FF.parentRef = jF, FF._parentIndex = pF) : (FF.extraParents = {
            ref: FF.parentRef,
            index: FF._parentIndex,
            next: FF.extraParents
          }, FF.parentRef = jF, FF._parentIndex = pF)
        }(this, FF, jF)
      }
      setParentIndex(FF, jF) {
        ! function(FF, jF, pF) {
          if (void 0 !== FF.extraParents)
            if (FF.parentRef[sF] !== jF[sF]) {
              for (let HF = FF.extraParents; void 0 !== HF; HF = HF.next)
                if (HF.ref[sF] === jF[sF]) return void(HF.index = pF)
            } else FF._parentIndex = pF;
          else FF._parentIndex = pF
        }(this, FF, jF)
      }
      removeParent() {
        return function(FF, jF) {
          if (FF.parentRef && FF.parentRef[sF] === jF[sF]) return FF.extraParents ? (FF.parentRef = FF.extraParents.ref, FF._parentIndex = FF.extraParents.index, FF.extraParents = FF.extraParents.next) : (FF.parentRef = void 0, FF._parentIndex = void 0), !0;
          let pF = FF.extraParents,
            HF = null;
          for (; pF;) {
            if (pF.ref[sF] === jF[sF]) return HF ? HF.next = pF.next : FF.extraParents = pF.next, !0;
            HF = pF, pF = pF.next
          }
          return void 0 === FF.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(FF) {
        return function(FF, jF) {
          if (void 0 !== FF.parentRef && jF(FF.parentRef, FF._parentIndex)) return {
            ref: FF.parentRef,
            index: FF._parentIndex
          };
          for (let pF = FF.extraParents; void 0 !== pF; pF = pF.next)
            if (jF(pF.ref, pF.index)) return {
              ref: pF.ref,
              index: pF.index
            }
        }(this, FF)
      }
      hasParent(FF) {
        return jp(this, FF)
      }
      indexInParent(FF) {
        return function(FF, jF) {
          if (FF.parentRef && FF.parentRef[sF] === jF[sF]) return FF._parentIndex;
          for (let pF = FF.extraParents; void 0 !== pF; pF = pF.next)
            if (pF.ref[sF] === jF[sF]) return pF.index
        }(this, FF)
      }
      getAllParents() {
        return function(FF) {
          const jF = [];
          FF.parentRef && jF.push({
            ref: FF.parentRef,
            index: FF._parentIndex
          });
          let pF = FF.extraParents;
          for (; pF;) jF.push({
            ref: pF.ref,
            index: pF.index
          }), pF = pF.next;
          return jF
        }(this)
      }
    }
    class Tp {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(FF) {
        this.ref = FF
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
      untracked(FF) {
        return FF()
      }
      markDirty() {}
      forEachChild(FF) {
        const jF = this.ref;
        if (jF[ZF]) {
          if ("string" !== typeof jF[ZF])
            for (const [pF, HF] of jF.entries()) HF && FF(HF[sF], jF._collectionIndexes?.[pF] ?? pF);
          return
        }
        const pF = jF.constructor,
          HF = pF?.[Symbol.metadata];
        if (!HF) return;
        const oF = HF[mF] ?? [];
        for (let vF = 0; vF < oF.length; vF++) {
          const pF = oF[vF],
            WF = jF[HF[pF].name];
          WF && FF(WF[sF], pF)
        }
      }
      forEachChildWithCtx(FF, jF) {
        this.forEachChild(((pF, HF) => jF(FF, pF, HF)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function Lp(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
      var pF;
      Object.defineProperty(FF, sF, {
        value: (pF = jF, new Tp(pF)),
        enumerable: !1,
        writable: !0
      })
    }

    function xp(FF, jF, pF, HF, vF, WF, KF) {
      void 0 !== KF ? KF(jF, HF, WF) : "string" === typeof pF ? jj[pF]?.(jF, HF, WF) : null != pF[Symbol.metadata] ? (jj.number(jF, HF[tF], WF), (vF & oF.ADD) === oF.ADD && FF.tryEncodeTypeId(jF, pF, HF.constructor, WF)) : jj.number(jF, HF[tF], WF)
    }
    const fp = function(FF, jF, pF, HF, vF, WF, tF, KF) {
        if (jF[WF.offset++] = 255 & (HF | vF), vF === oF.DELETE) return;
        const zF = pF.encDescriptor,
          CF = pF.ref,
          qF = CF[hF][HF] ?? CF[zF.names[HF]];
        xp(FF, jF, zF.types[HF], qF, vF, WF, zF.encoders[HF])
      },
      ap = function(FF, jF, pF, HF, vF, WF) {
        if (jF[WF.offset++] = 255 & vF, jj.number(jF, HF, WF), vF === oF.DELETE) return;
        const tF = pF.ref;
        if ((vF & oF.ADD) === oF.ADD) {
          const FF = tF.$indexes.get(HF);
          jj.string(jF, FF, WF)
        }
        xp(FF, jF, tF[ZF], tF[gF](HF), vF, WF)
      },
      Vp = function(FF, jF, pF, HF, vF, WF) {
        if (jF[WF.offset++] = 255 & vF, jj.number(jF, HF, WF), vF === oF.DELETE) return;
        const tF = pF.ref;
        xp(FF, jF, tF[ZF], tF[gF](HF), vF, WF)
      },
      Ep = function(FF, jF, pF, HF, vF, WF) {
        const tF = pF.ref;
        (vF & oF.ADD) === oF.ADD && "function" === typeof tF.set ? ap(FF, jF, pF, HF, vF, WF) : Vp(FF, jF, pF, HF, vF, WF)
      },
      dp = function(FF, jF, pF, HF, vF, WF, KF, zF) {
        const CF = pF.refTarget,
          qF = CF[ZF],
          iF = "string" !== typeof qF;
        let lF;
        if (zF && pF.isFiltered && iF) {
          const FF = CF.tmpItems[HF];
          if (!FF) return;
          if (lF = FF[tF], vF === oF.DELETE) vF = oF.DELETE_BY_REFID;
          else if ((vF & oF.ADD) === oF.ADD) vF = oF.ADD_BY_REFID;
          else if ((vF & oF.MOVE) === oF.MOVE) return
        } else if (vF === oF.DELETE && iF) {
          const FF = CF.tmpItems[HF];
          if (!FF) return;
          lF = FF[tF], vF = oF.DELETE_BY_REFID
        } else lF = HF;
        if (jF[WF.offset++] = 255 & vF, jj.number(jF, lF, WF), vF === oF.DELETE || vF === oF.DELETE_BY_REFID) return;
        xp(FF, jF, qF, CF[gF](HF, KF), vF, WF)
      };

    function np(FF, jF, pF, HF, vF, WF, KF) {
      const zF = FF.resyncVisited;
      let CF = zF.get(FF.currentRefId);
      if (void 0 === CF && zF.set(FF.currentRefId, CF = new Set), CF.add(HF), void 0 !== vF && pF === oF.ADD && vF !== WF) {
        const pF = vF[tF];
        void 0 !== pF && (FF.root.removeRef(pF), KF?.push({
          ref: jF,
          refId: FF.currentRefId,
          op: oF.DELETE,
          dynamicIndex: HF,
          value: void 0,
          previousValue: vF
        }))
      }
    }

    function Bp(FF, jF, pF, HF) {
      const oF = jF[tF];
      if (void 0 === oF || pF.has(oF)) return;
      pF.add(oF);
      const vF = jF.constructor[Symbol.metadata],
        WF = vF?.[mF];
      if (void 0 === WF) return;
      const KF = vF[LF];
      for (let tF = 0; tF < WF.length; tF++) {
        const oF = WF[tF];
        if (void 0 !== KF && KF.includes(oF)) continue;
        const zF = vF[oF],
          CF = jF[zF.name];
        CF && (MH.is(zF.type) ? Bp(FF, CF, pF, HF) : Ap(FF, CF, pF, HF))
      }
    }

    function Ap(FF, jF, pF, HF) {
      const vF = jF[yF] ?? jF,
        WF = vF[tF];
      if (void 0 === WF || pF.has(WF)) return;
      pF.add(WF);
      const KF = FF.resyncVisited.get(WF);
      if (void 0 === KF) return;
      const zF = FF.root;
      vF[lF](KF, ((FF, pF) => {
        HF?.push({
          ref: jF,
          refId: WF,
          op: oF.DELETE,
          dynamicIndex: pF,
          value: void 0,
          previousValue: FF
        });
        const vF = FF?.[tF];
        void 0 !== vF && zF.removeRef(vF)
      }), (jF => {
        MH.isSchema(jF) && Bp(FF, jF, pF, HF)
      }))
    }
    const Up = 1,
      ep = 2,
      Gp = 3,
      Sp = 4,
      wp = 5;

    function cp(FF, jF, pF, HF, vF, WF, KF, zF, CF) {
      const qF = FF.root;
      let gF;
      if ((jF & oF.DELETE) === oF.DELETE) {
        const FF = vF?.[tF];
        void 0 !== FF && qF.removeRef(FF), jF !== oF.DELETE_AND_ADD && pF[iF](HF), gF = void 0
      }
      if (jF === oF.DELETE);
      else if ("string" === typeof WF) gF = Rj[WF](KF, zF);
      else if (Vj(WF)) gF = function(FF, jF, pF) {
        return dj(FF, (0, Rj[FF.wire])(jF, pF))
      }(WF.quantized, KF, zF);
      else if (MH.is(WF)) {
        const pF = Rj.number(KF, zF);
        if (gF = qF.refs.get(pF), (jF & oF.ADD) === oF.ADD) {
          const HF = FF.getInstanceType(KF, zF, WF);
          gF || (gF = FF.createInstanceOfType(HF)), qF.addRef(pF, gF, gF !== vF || jF === oF.DELETE_AND_ADD && gF === vF)
        }
      } else {
        const pF = (lF = Object.keys(WF)[0], Dj[lF]),
          HF = Rj.number(KF, zF);
        null !== FF.resyncVisited && function(FF, jF) {
          const pF = FF.resyncVisited;
          pF.has(jF) || pF.set(jF, new Set)
        }(FF, HF);
        const iF = qF.refs.has(HF) ? vF || qF.refs.get(HF) : pF.constructor.initializeForDecoder();
        if (gF = iF.clone(!0), gF[ZF] = Object.values(WF)[0], vF) {
          let FF = vF[tF];
          if (void 0 !== FF && HF !== FF) {
            (jF & oF.DELETE) !== oF.DELETE && qF.removeRef(FF);
            const pF = vF.entries();
            let HF;
            for (;
              (HF = pF.next()) && !HF.done;) {
              const [jF, pF] = HF.value;
              "object" === typeof pF && (FF = pF[tF]), CF?.push({
                ref: vF,
                refId: FF,
                op: oF.DELETE,
                field: jF,
                value: void 0,
                previousValue: pF
              })
            }
          }
        }
        qF.addRef(HF, gF, iF !== vF || jF === oF.DELETE_AND_ADD && iF === vF)
      }
      var lF;
      return gF
    }
    const rp = function(FF, jF, pF, HF, oF) {
        const vF = jF[pF.offset++],
          WF = HF.constructor[Symbol.metadata],
          tF = vF >> 6 << 6,
          KF = vF % (tF || 255),
          zF = WF[KF];
        if (void 0 === zF) return console.warn("@colyseus/schema: field not defined at", {
          index: KF,
          ref: HF.constructor.name,
          metadata: WF
        }), -1;
        const CF = !0 === zF.deprecated,
          qF = CF ? void 0 : HF[gF](KF),
          iF = cp(FF, tF, HF, KF, qF, zF.type, jF, pF, oF);
        CF || (null !== iF && void 0 !== iF && (HF[zF.name] = iF), qF !== iF && oF?.push({
          ref: HF,
          refId: FF.currentRefId,
          op: tF,
          field: zF.name,
          value: iF,
          previousValue: qF
        }))
      },
      kp = function(FF, jF, pF, HF, vF) {
        const WF = HF[yF] ?? HF,
          tF = jF[pF.offset++];
        if (tF === oF.CLEAR) return FF.removeChildRefs(WF, vF), void WF.clear();
        const KF = Rj.number(jF, pF),
          zF = WF[ZF],
          CF = WF.constructor.COLLECTION_KIND;
        let qF;
        (tF & oF.ADD) === oF.ADD ? CF === Up ? (qF = Rj.string(jF, pF), WF.setIndex(KF, qF)) : qF = KF : qF = WF.getIndex(KF);
        const iF = WF[gF](KF),
          lF = cp(FF, tF, HF, KF, iF, zF, jF, pF, vF);
        if (null !== FF.resyncVisited && np(FF, HF, tF, qF, iF, lF, vF), null !== lF && void 0 !== lF) switch (CF) {
          case Up:
            WF.$items.set(qF, lF);
            break;
          case ep:
            WF.$setAt(KF, lF, null !== FF.resyncVisited && tF === oF.ADD ? oF.REPLACE : tF);
            break;
          case Gp:
          case Sp:
          case wp:
            WF.$items.has(KF) || (WF.$items.set(KF, lF), "number" === typeof WF.$refId && KF >= WF.$refId && (WF.$refId = KF + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${WF.constructor?.name} \u2014 item at index ${KF} was not stored.`)
        }
        iF !== lF && vF?.push({
          ref: HF,
          refId: FF.currentRefId,
          op: tF,
          dynamicIndex: qF,
          value: lF,
          previousValue: iF
        })
      },
      Pp = function(FF, jF, pF, HF, vF) {
        const WF = HF[yF] ?? HF;
        let tF, KF = jF[pF.offset++];
        if (KF === oF.CLEAR) return FF.removeChildRefs(WF, vF), void WF.clear();
        if (KF === oF.REVERSE) return void WF.items.reverse();
        if (KF === oF.DELETE_BY_REFID) {
          const KF = Rj.number(jF, pF),
            zF = FF.root.refs.get(KF);
          if (void 0 === zF) return;
          if (FF.root.removeRef(KF), tF = WF.findIndex((FF => FF === zF)), -1 === tF) return;
          return WF[iF](tF), void vF?.push({
            ref: HF,
            refId: FF.currentRefId,
            op: oF.DELETE,
            dynamicIndex: tF,
            value: void 0,
            previousValue: zF
          })
        }
        if (KF === oF.ADD_BY_REFID) {
          const HF = Rj.number(jF, pF),
            oF = FF.root.refs.get(HF);
          oF && (tF = WF.findIndex((FF => FF === oF))), -1 !== tF && void 0 !== tF || (tF = WF.length)
        } else tF = Rj.number(jF, pF);
        const zF = WF[ZF];
        let CF = tF;
        const qF = WF.items[tF],
          gF = cp(FF, KF, HF, tF, qF, zF, jF, pF, vF);
        null !== FF.resyncVisited && np(FF, HF, KF, tF, qF, gF, vF), null !== gF && void 0 !== gF && gF !== qF && WF.$setAt(tF, gF, null !== FF.resyncVisited && KF === oF.ADD ? oF.REPLACE : KF), qF !== gF && vF?.push({
          ref: HF,
          refId: FF.currentRefId,
          op: KF,
          dynamicIndex: CF,
          value: gF,
          previousValue: qF
        })
      };
    class Np extends Error {}

    function FH(FF, jF, pF, HF) {
      if (!(FF instanceof jF)) throw new Np(`a '${jF.name}' was expected, but '${FF&&FF.constructor.name}' was provided in ${pF.constructor.name}#${HF}`)
    }
    const jH = (FF, jF) => {
        const pF = FF.toString(),
          HF = jF.toString();
        return pF < HF ? -1 : pF > HF ? 1 : 0
      },
      pH = {
        get: (FF, jF) => "symbol" === typeof jF || isNaN(jF) ? Reflect.get(FF, jF) : FF.items[jF],
        set: (FF, jF, pF) => {
          if ("symbol" !== typeof jF && !isNaN(jF)) {
            if (void 0 === pF || null === pF) FF.$deleteAt(jF);
            else {
              let HF;
              if (pF[sF]) {
                FH(pF, FF[ZF], FF, jF);
                const vF = FF.items[jF];
                FF.isMovingItems ? (HF = FF.$wireIndex(Number(jF)), void 0 !== vF ? pF[sF].isNew ? FF[sF].indexedOperation(HF, oF.MOVE_AND_ADD) : (FF[sF].getChange(HF) & oF.DELETE) === oF.DELETE ? FF[sF].indexedOperation(HF, oF.DELETE_AND_MOVE) : FF[sF].indexedOperation(HF, oF.MOVE) : pF[sF].isNew && FF[sF].indexedOperation(HF, oF.ADD), pF[sF].setParent(FF, FF[sF].root, HF)) : HF = FF.$changeAt(Number(jF), pF), void 0 !== vF && vF[sF].root?.remove(vF[sF])
              } else HF = FF.$changeAt(Number(jF), pF);
              FF.items[jF] = pF, void 0 !== HF && (FF.tmpItems[HF] = pF)
            }
            return !0
          }
          return Reflect.set(FF, jF, pF)
        },
        deleteProperty: (FF, jF) => ("number" === typeof jF ? FF.$deleteAt(jF) : delete FF[jF], !0),
        has: (FF, jF) => "symbol" === typeof jF || isNaN(Number(jF)) ? Reflect.has(FF, jF) : Reflect.has(FF.items, jF)
      };
    class HH {
      [sF];
      [tF];
      [yF];
      [ZF];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[zF] = dp;
      static[CF] = Pp;
      static COLLECTION_KIND = ep;
      static[qF](FF, jF, pF) {
        if (!pF) return !0;
        const HF = FF[yF] ?? FF;
        return "string" === typeof HF[ZF] || pF.isChangeTreeVisible(HF.tmpItems[jF]?.[sF])
      }
      static is(FF) {
        return Array.isArray(FF) || void 0 !== FF.array
      }
      static from(FF) {
        return new HH(...Array.from(FF))
      }
      constructor() {
        this[ZF] = void 0, this[yF] = this;
        const FF = new Proxy(this, pH);
        return Object.defineProperty(this, sF, {
          value: new Mp(FF, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), FF
      }
      static initializeForDecoder() {
        const FF = Object.create(HH.prototype);
        FF.items = [], FF.isMovingItems = !1, FF._needsCompaction = !1, FF[ZF] = void 0, FF[yF] = FF;
        const jF = new Proxy(FF, pH);
        return Lp(FF, jF), jF
      }
      set length(FF) {
        0 === FF ? this.clear() : FF < this.items.length ? this.splice(FF, this.length - FF) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[sF].pause()
      }
      resumeTracking() {
        this[sF].resume()
      }
      untracked(FF) {
        return this[sF].untracked(FF)
      }
      get isTrackingPaused() {
        return this[sF].paused
      }
      push() {
        const FF = this[yF],
          jF = FF.items,
          pF = FF.tmpItems,
          HF = FF[sF],
          vF = FF[ZF];
        let WF = pF.length;
        for (let tF = 0, KF = arguments.length; tF < KF; tF++, WF++) {
          const KF = tF < 0 || arguments.length <= tF ? void 0 : arguments[tF];
          if (void 0 === KF || null === KF) return;
          "object" === typeof KF && vF && FH(KF, vF, FF, tF), HF.indexedOperation(WF, oF.ADD), jF.push(KF), pF.push(KF), KF[sF]?.setParent(this, HF.root, WF)
        }
        return WF
      }
      pop() {
        const FF = this[yF],
          jF = FF.tmpItems,
          pF = FF.deletedIndexes;
        let HF = -1;
        for (let vF = jF.length - 1; vF >= 0; vF--)
          if (!0 !== pF[vF]) {
            HF = vF;
            break
          } if (HF < 0) return;
        const oF = FF.$isUnsentAdd(HF);
        return FF[sF].delete(HF), oF ? FF.$cancelAdd(HF) : pF[HF] = !0, FF.items.pop()
      }
      at(FF) {
        return FF < 0 && (FF += this.length), this.items[FF]
      }
      $wireIndex(FF) {
        const jF = this.deletedIndexes;
        if (0 === jF.length) return FF;
        const pF = this.tmpItems;
        let HF = 0;
        for (let oF = 0; oF < pF.length; oF++)
          if (!0 !== jF[oF]) {
            if (HF === FF) return oF;
            HF++
          } return pF.length + (FF - HF)
      }
      $isUnsentAdd(FF) {
        const jF = this[sF];
        return 0 === (576 & jF.flags) && !jF.paused && "string" !== typeof this[ZF] && jF.operationAt(FF) === oF.ADD
      }
      $cancelAdd(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const pF = this[sF],
          HF = this.tmpItems[FF];
        this.tmpItems.splice(FF, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(FF, 1), pF.removeAt(FF, 1);
        const oF = HF?.[sF];
        void 0 !== oF && void 0 === oF.root && oF.removeParent(this), jF && this.$reindexChildren(FF)
      }
      $reindexChildren(FF, jF) {
        if (!this[sF].hasFilteredFields) return;
        if ("string" === typeof this[ZF]) return;
        const pF = this.tmpItems,
          HF = pF.length;
        if (void 0 !== jF)
          for (; FF < HF && pF[FF] === jF[FF];) FF++;
        for (let oF = FF; oF < HF; oF++) pF[oF]?.[sF]?.setParentIndex(this, oF)
      }
      $changeAt(FF, jF) {
        if (void 0 === jF || null === jF) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[FF] === jF) return;
        const pF = void 0 !== this.items[FF] ? "object" === typeof jF ? oF.DELETE_AND_ADD : oF.REPLACE : oF.ADD,
          HF = this.$wireIndex(FF),
          vF = this[sF];
        return vF.change(HF, pF), jF[sF]?.setParent(this, vF.root, HF), HF
      }
      $deleteAt(FF, jF) {
        this[sF].delete(this.$wireIndex(FF), jF)
      }
      $setAt(FF, jF, pF) {
        pF === oF.ADD && void 0 !== this.items[FF] ? this.items.splice(FF, 0, jF) : pF === oF.DELETE_AND_MOVE ? (this.items.splice(FF, 1), this.items[FF] = jF) : (FF > this.items.length && (this._needsCompaction = !0), this.items[FF] = jF)
      }
      clear() {
        const FF = this[yF];
        if (0 === FF.items.length) return;
        const jF = FF[sF];
        jF.forEachChild(((FF, pF) => {
          jF.root?.remove(FF)
        })), jF.discard(), jF.operation(oF.CLEAR), FF.items.length = 0, FF.tmpItems.length = 0
      } [RF]() {
        const FF = this[yF] ?? this,
          jF = FF[sF];
        if (jF.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const pF = FF.items;
        for (let HF = 0; HF < pF.length; HF++) pF[HF]?.[RF]?.();
        FF.items.length = 0, FF.tmpItems.length = 0, FF.deletedIndexes.length = 0, jF.recycle(), FF[tF] = void 0
      }
      concat() {
        return new HH(...this.items.concat(...arguments))
      }
      join(FF) {
        return this.items.join(FF)
      }
      reverse() {
        const FF = this[yF],
          jF = FF[sF];
        if (jF.has() || FF.deletedIndexes.length > 0) {
          const jF = FF.items.slice().reverse();
          return this.clear(), this.push(...jF), this
        }
        return jF.operation(oF.REVERSE), FF.items.reverse(), FF.tmpItems.reverse(), FF.$reindexChildren(0), this
      }
      shift() {
        const FF = this[yF],
          jF = FF.items;
        if (0 === jF.length) return;
        const pF = FF[sF],
          HF = FF.deletedIndexes;
        let vF = 0;
        for (; !0 === HF[vF];) vF++;
        const WF = FF.$isUnsentAdd(vF);
        return pF.delete(vF, oF.DELETE), WF ? FF.$cancelAdd(vF) : HF[vF] = !0, jF.shift()
      }
      slice(FF, jF) {
        const pF = new HH;
        return pF.push(...this.items.slice(FF, jF)), pF
      }
      sort() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jH;
        const jF = this[yF];
        jF.isMovingItems = !0;
        const pF = jF[sF];
        return jF.items.sort(FF).forEach(((FF, jF) => pF.change(jF, oF.REPLACE))), jF.tmpItems.sort(FF), jF.$reindexChildren(0), jF.isMovingItems = !1, this
      }
      splice(FF, jF) {
        const pF = this[yF],
          HF = pF[sF],
          vF = pF.items,
          WF = pF.tmpItems,
          tF = pF.deletedIndexes,
          KF = vF.length,
          zF = WF.length;
        for (var CF = arguments.length, qF = new Array(CF > 2 ? CF - 2 : 0), gF = 2; gF < CF; gF++) qF[gF - 2] = arguments[gF];
        const iF = qF.length,
          lF = [];
        for (let oF = 0; oF < zF; oF++) !0 !== tF[oF] && lF.push(oF);
        let ZF;
        if (KF > FF) {
          void 0 === jF && (jF = KF - FF);
          for (let vF = FF; vF < FF + jF; vF++) {
            const FF = lF[vF],
              jF = pF.$isUnsentAdd(FF);
            HF.delete(FF, oF.DELETE), jF ? (ZF ??= []).push(FF) : tF[FF] = !0
          }
        } else jF = 0;
        if (iF > 0) {
          const vF = lF[FF] ?? KF,
            zF = Math.min(iF, jF);
          for (let FF = 0; FF < zF; FF++) {
            const jF = vF + FF;
            let pF;
            const KF = void 0 !== ZF ? ZF.indexOf(jF) : -1; - 1 !== KF ? (ZF.splice(KF, 1), pF = oF.ADD) : pF = tF[jF] ? oF.DELETE_AND_ADD : oF.ADD, HF.indexedOperation(jF, pF), WF[jF] = qF[FF], tF[jF] = !1, qF[FF][sF]?.setParent(this, HF.root, jF)
          }
          const CF = iF - zF;
          if (CF > 0) {
            const FF = vF + zF;
            HF.insertAt(FF, CF);
            for (let jF = 0; jF < CF; jF++) qF[zF + jF][sF]?.setParent(this, HF.root, FF + jF);
            tF.length > 0 && tF.splice(FF, 0, ...new Array(CF).fill(!1)), WF.splice(FF, 0, ...qF.slice(zF)), pF.$reindexChildren(FF + CF)
          }
        }
        if (void 0 !== ZF && ZF.length > 0) {
          for (let FF = ZF.length - 1; FF >= 0; FF--) pF.$cancelAdd(ZF[FF], !1);
          pF.$reindexChildren(ZF[0])
        }
        return HF.root?.enqueueChangeTree(HF), vF.splice(FF, jF, ...qF)
      }
      unshift() {
        const FF = this[yF],
          jF = FF[sF];
        jF.unshift(arguments.length);
        for (let HF = 0; HF < arguments.length; HF++)(HF < 0 || arguments.length <= HF ? void 0 : arguments[HF])?.[sF]?.setParent(this, jF.root, HF);
        const pF = FF.deletedIndexes;
        return pF.length > 0 && pF.unshift(...new Array(arguments.length).fill(!1)), FF.tmpItems.unshift(...arguments), FF.$reindexChildren(arguments.length), FF.items.unshift(...arguments)
      }
      indexOf(FF, jF) {
        return this.items.indexOf(FF, jF)
      }
      lastIndexOf(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(FF, jF)
      }
      every(FF, jF) {
        return this.items.every(FF, jF)
      }
      some(FF, jF) {
        return this.items.some(FF, jF)
      }
      forEach(FF, jF) {
        return this.items.forEach(FF, jF)
      }
      map(FF, jF) {
        return this.items.map(FF, jF)
      }
      filter(FF, jF) {
        return this.items.filter(FF, jF)
      }
      reduce(FF, jF) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(FF, jF) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(FF, jF) {
        return this.items.find(FF, jF)
      }
      findIndex(FF, jF) {
        return this.items.findIndex(FF, jF)
      }
      fill(FF, jF, pF) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(FF, jF, pF) {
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
        return HH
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
      includes(FF, jF) {
        return this.items.includes(FF, jF)
      }
      flatMap(FF, jF) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(FF) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(FF, jF) {
        const pF = this.items.slice();
        return FF < 0 && (FF += this.length), pF[FF] = jF, new HH(...pF)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(FF) {
        return this.items.slice().sort(FF)
      }
      toSpliced(FF, jF) {
        for (var pF = arguments.length, HF = new Array(pF > 2 ? pF - 2 : 0), oF = 2; oF < pF; oF++) HF[oF - 2] = arguments[oF];
        const vF = this.items.slice();
        return vF.splice.apply(vF, arguments), vF
      }
      shuffle() {
        return this.move((FF => {
          let jF = this.items.length;
          for (; 0 != jF;) {
            let FF = Math.floor(Math.random() * jF);
            jF--, [this[jF], this[FF]] = [this[FF], this[jF]]
          }
        }))
      }
      move(FF) {
        return this.isMovingItems = !0, FF(this), this.isMovingItems = !1, this
      } [gF](FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const pF = this[yF] ?? this;
        return jF || pF.deletedIndexes[FF] ? pF.items[FF] : pF.tmpItems[FF] || pF.items[FF]
      } [iF](FF) {
        const jF = this[yF] ?? this;
        jF.items[FF] = void 0, jF._needsCompaction = !0
      } [JF]() {
        const FF = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, FF), this.deletedIndexes.length = 0)
      } [DF]() {
        const FF = this[yF] ?? this;
        FF._needsCompaction && (FF._needsCompaction = !1, FF.items = FF.items.filter((FF => void 0 !== FF)))
      } [lF](FF, jF, pF) {
        const HF = this[yF] ?? this,
          oF = HF.items;
        let vF = !1;
        for (let WF = 0; WF < oF.length; WF++) {
          const tF = oF[WF];
          FF.has(WF) ? pF(tF) : (vF = !0, jF(tF, WF), HF[iF](WF))
        }
        vF && HF[DF]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((FF => "function" === typeof FF.toJSON ? FF.toJSON() : FF))
      }
      clone(FF) {
        let jF;
        return FF ? (jF = new HH, jF.push(...this.items)) : jF = new HH(...this.map((FF => FF[sF] ? FF.clone() : FF))), jF
      }
    }
    bj("array", {
      constructor: HH
    });
    class oH {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(FF) {
        const jF = this.indexByKey[FF];
        return void 0 === jF ? void 0 : jF
      }
      assign(FF) {
        const jF = this.nextIndex++;
        return this.indexByKey[FF] = jF, this.keyByIndex.set(jF, FF), jF
      }
      snapshot(FF, jF) {
        (this.snapshots ??= new Map).set(FF, jF)
      }
      forgetSnapshot(FF) {
        this.snapshots?.delete(FF)
      }
      snapshotAt(FF) {
        return this.snapshots?.get(FF)
      }
      setIndex(FF, jF) {
        this.keyByIndex.set(FF, jF), this.indexByKey[jF] = FF
      }
      keyOf(FF) {
        return this.keyByIndex.get(FF)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [FF] of this.snapshots) {
            const jF = this.keyByIndex.get(FF);
            void 0 !== jF && (delete this.indexByKey[jF], this.keyByIndex.delete(FF))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class vH {
      [sF];
      [tF];
      childType;
      [ZF];
      $items = new Map;
      journal = new oH;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(FF) {
        (this._stream ??= Xj()).maxPerTick = FF
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(FF) {
        (this._stream ??= Xj()).priority = FF
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[zF] = ap;
      static[CF] = kp;
      static COLLECTION_KIND = Up;
      static[qF](FF, jF, pF) {
        if (!pF || "string" === typeof FF[ZF]) return !0;
        const HF = FF[gF](jF) ?? FF.journal.snapshotAt(jF);
        return pF.isChangeTreeVisible(HF[sF])
      }
      static is(FF) {
        return void 0 !== FF.map
      }
      constructor(FF) {
        if (Object.defineProperty(this, sF, {
            value: new Mp(this),
            enumerable: !1,
            writable: !0
          }), this[ZF] = void 0, FF)
          if (FF instanceof Map || FF instanceof vH) FF.forEach(((FF, jF) => this.set(jF, FF)));
          else
            for (const jF in FF) this.set(jF, FF[jF])
      }
      static initializeForDecoder() {
        const FF = Object.create(vH.prototype);
        return FF.$items = new Map, FF.journal = new oH, FF[ZF] = void 0, Lp(FF), FF
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return vH
      }
      set(FF, jF) {
        if (void 0 === jF || null === jF) throw new Error(`MapSchema#set('${FF}', ${jF}): trying to set ${jF} value on '${FF}'.`);
        "object" === typeof jF && this[ZF] && FH(jF, this[ZF], this, FF), FF = FF.toString();
        const pF = this[sF],
          HF = void 0 !== jF[sF],
          vF = this.journal;
        let WF, tF = vF.indexOf(FF);
        if (void 0 !== tF) {
          WF = oF.REPLACE;
          const pF = this.$items.get(FF);
          if (pF === jF) return;
          HF && (WF = oF.DELETE_AND_ADD, void 0 !== pF && pF[sF].root?.remove(pF[sF])), void 0 !== vF.snapshotAt(tF) && vF.forgetSnapshot(tF)
        } else tF = vF.assign(FF), WF = oF.ADD;
        return this.$items.set(FF, jF), WF === oF.ADD && pF.isStreamCollection ? void 0 !== pF.root && mj(this, pF.root, tF) : pF.change(tF, WF), HF && jF[sF].setParent(this, pF.root, tF), this
      }
      get(FF) {
        return this.$items.get(FF)
      }
      getOrInsert(FF, jF) {
        return this.$items.has(FF) ? this.$items.get(FF) : (this.set(FF, jF), jF)
      }
      getOrInsertComputed(FF, jF) {
        if (this.$items.has(FF)) return this.$items.get(FF);
        const pF = jF(FF);
        return this.set(FF, pF), pF
      }
      delete(FF) {
        if (!this.$items.has(FF)) return !1;
        const jF = this.journal.indexOf(FF),
          pF = this.$items.get(FF),
          HF = this[sF];
        if (HF.isStreamCollection) {
          const oF = HF.root;
          let vF = !1;
          return void 0 !== oF && (vF = Ij(this, oF, this[tF], jF)), void 0 !== pF?.[sF] && oF?.remove(pF[sF]), this.$items.delete(FF), vF || this.journal.snapshot(jF, pF), !0
        }
        return this.journal.snapshot(jF, pF), HF.delete(jF), this.$items.delete(FF)
      }
      clear() {
        const FF = this[sF];
        FF.discard(), FF.forEachChild(((jF, pF) => {
          FF.root?.remove(jF)
        })), this.journal.reset(), this.$items.clear(), FF.operation(oF.CLEAR)
      } [RF]() {
        const FF = this[sF];
        if (FF.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((FF => FF?.[RF]?.())), this.$items.clear(), this.journal.reset(), FF.recycle(), this[tF] = void 0
      }
      has(FF) {
        return this.$items.has(FF)
      }
      forEach(FF) {
        this.$items.forEach(FF)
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
        this[sF].pause()
      }
      resumeTracking() {
        this[sF].resume()
      }
      untracked(FF) {
        return this[sF].untracked(FF)
      }
      get isTrackingPaused() {
        return this[sF].paused
      }
      setIndex(FF, jF) {
        this.journal.setIndex(FF, jF)
      }
      getIndex(FF) {
        return this.journal.keyOf(FF)
      } [gF](FF) {
        const jF = this.journal.keyOf(FF);
        return void 0 !== jF ? this.$items.get(jF) : void 0
      } [iF](FF) {
        const jF = this.journal.keyOf(FF);
        void 0 !== jF && (this.$items.delete(jF), this.journal.keyByIndex.delete(FF))
      } [lF](FF, jF, pF) {
        let HF = null;
        if (this.$items.forEach(((oF, vF) => {
            FF.has(vF) ? pF(oF) : ((HF ??= new Set).add(vF), jF(oF, vF))
          })), null !== HF) {
          HF.forEach((FF => {
            this.$items.delete(FF), delete this.journal.indexByKey[FF]
          }));
          const FF = [];
          this.journal.keyByIndex.forEach(((jF, pF) => {
            HF.has(jF) && FF.push(pF)
          }));
          for (let jF = 0; jF < FF.length; jF++) this.journal.keyByIndex.delete(FF[jF])
        }
      } [JF]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(FF) {
        xj(this, FF)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (FF => {
          let [jF, pF] = FF;
          return [jF, "function" === typeof pF.toJSON ? pF.toJSON() : pF]
        })))
      }
      clone(FF) {
        let jF;
        return FF ? jF = Object.assign(new vH, this) : (jF = new vH, this.forEach(((FF, pF) => {
          FF[sF] ? jF.set(pF, FF.clone()) : jF.set(pF, FF)
        }))), jF
      }
    }
    bj("map", {
      constructor: vH
    });
    class WH {
      [sF];
      [tF];
      [ZF];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(FF) {
        (this._stream ??= Xj()).maxPerTick = FF
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(FF) {
        (this._stream ??= Xj()).priority = FF
      }
      static[zF] = Vp;
      static[CF] = kp;
      static COLLECTION_KIND = Sp;
      static[qF](FF, jF, pF) {
        return !pF || "string" === typeof FF[ZF] || pF.isChangeTreeVisible((FF[gF](jF) ?? FF.deletedItems[jF])[sF])
      }
      static is(FF) {
        return void 0 !== FF.collection
      }
      constructor(FF) {
        Object.defineProperty(this, sF, {
          value: new Mp(this),
          enumerable: !1,
          writable: !0
        }), this[ZF] = void 0, FF && FF.forEach((FF => this.add(FF)))
      }
      static initializeForDecoder() {
        const FF = Object.create(WH.prototype);
        return FF.$items = new Map, FF.deletedItems = {}, FF.$refId = 0, FF[ZF] = void 0, Lp(FF), FF
      }
      add(FF) {
        const jF = this.$refId++,
          pF = this[sF];
        return this.$items.set(jF, FF), pF.isStreamCollection ? void 0 !== pF.root && mj(this, pF.root, jF) : pF.change(jF), void 0 !== FF[sF] && FF[sF].setParent(this, pF.root, jF), jF
      }
      at(FF) {
        const jF = Array.from(this.$items.keys())[FF];
        return this.$items.get(jF)
      }
      entries() {
        return this.$items.entries()
      }
      delete(FF) {
        const jF = this.$items.entries();
        let pF, HF;
        for (;
          (HF = jF.next()) && !HF.done;)
          if (FF === HF.value[1]) {
            pF = HF.value[0];
            break
          } if (void 0 === pF) return !1;
        const oF = this[sF];
        if (oF.isStreamCollection) {
          const FF = oF.root,
            jF = this.$items.get(pF);
          return void 0 !== FF && Ij(this, FF, this[tF], pF), void 0 !== jF?.[sF] && FF?.remove(jF[sF]), this.deletedItems[pF] = jF, this.$items.delete(pF)
        }
        return this.deletedItems[pF] = oF.delete(pF), this.$items.delete(pF)
      }
      clear() {
        const FF = this[sF];
        FF.discard(), FF.forEachChild(((jF, pF) => {
          FF.root?.remove(jF)
        })), this.$items.clear(), FF.operation(oF.CLEAR)
      } [RF]() {
        const FF = this[sF];
        if (FF.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((FF => FF?.[RF]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, FF.recycle(), this[tF] = void 0
      }
      has(FF) {
        return Array.from(this.$items.values()).some((jF => jF === FF))
      }
      forEach(FF) {
        this.$items.forEach(((jF, pF, HF) => FF(jF, pF, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[sF].pause()
      }
      resumeTracking() {
        this[sF].resume()
      }
      untracked(FF) {
        return this[sF].untracked(FF)
      }
      get isTrackingPaused() {
        return this[sF].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(FF, jF) {}
      getIndex(FF) {
        return FF
      } [gF](FF) {
        return this.$items.get(FF)
      } [iF](FF) {
        this.$items.delete(FF)
      } [lF](FF, jF, pF) {
        let HF = null;
        if (this.$items.forEach(((oF, vF) => {
            FF.has(vF) ? pF(oF) : ((HF ??= []).push(vF), jF(oF, vF))
          })), null !== HF)
          for (let oF = 0; oF < HF.length; oF++) this[iF](HF[oF])
      } [JF]() {
        for (const FF in this.deletedItems) delete this.deletedItems[FF]
      }
      _dropView(FF) {
        xj(this, FF)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const FF = [];
        return this.forEach(((jF, pF) => {
          FF.push("function" === typeof jF.toJSON ? jF.toJSON() : jF)
        })), FF
      }
      clone(FF) {
        let jF;
        return FF ? jF = Object.assign(new WH, this) : (jF = new WH, this.forEach((FF => {
          FF[sF] ? jF.add(FF.clone()) : jF.add(FF)
        }))), jF
      }
    }
    bj("collection", {
      constructor: WH
    });
    class tH {
      [sF];
      [tF];
      [ZF];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(FF) {
        (this._stream ??= Xj()).maxPerTick = FF
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(FF) {
        (this._stream ??= Xj()).priority = FF
      }
      static[zF] = Vp;
      static[CF] = kp;
      static COLLECTION_KIND = Gp;
      static[qF](FF, jF, pF) {
        return !pF || "string" === typeof FF[ZF] || pF.isVisible((FF[gF](jF) ?? FF.deletedItems[jF])[sF])
      }
      static is(FF) {
        return void 0 !== FF.set
      }
      constructor(FF) {
        Object.defineProperty(this, sF, {
          value: new Mp(this),
          enumerable: !1,
          writable: !0
        }), this[ZF] = void 0, FF && FF.forEach((FF => this.add(FF)))
      }
      static initializeForDecoder() {
        const FF = Object.create(tH.prototype);
        return FF.$items = new Map, FF.deletedItems = {}, FF.$refId = 0, FF[ZF] = void 0, Lp(FF), FF
      }
      add(FF) {
        if (this.has(FF)) return !1;
        const jF = this.$refId++,
          pF = this[sF];
        return this.$items.set(jF, FF), pF.isStreamCollection ? void 0 !== pF.root && mj(this, pF.root, jF) : pF.change(jF, oF.ADD), void 0 !== FF[sF] && FF[sF].setParent(this, pF.root, jF), jF
      }
      entries() {
        return this.$items.entries()
      }
      delete(FF) {
        const jF = this.$items.entries();
        let pF, HF;
        for (;
          (HF = jF.next()) && !HF.done;)
          if (FF === HF.value[1]) {
            pF = HF.value[0];
            break
          } if (void 0 === pF) return !1;
        const oF = this[sF];
        if (oF.isStreamCollection) {
          const FF = oF.root,
            jF = this.$items.get(pF);
          return void 0 !== FF && Ij(this, FF, this[tF], pF), void 0 !== jF?.[sF] && FF?.remove(jF[sF]), this.deletedItems[pF] = jF, this.$items.delete(pF)
        }
        return this.deletedItems[pF] = oF.delete(pF), this.$items.delete(pF)
      }
      clear() {
        const FF = this[sF];
        FF.discard(), this.$items.clear(), FF.operation(oF.CLEAR)
      } [RF]() {
        const FF = this[sF];
        if (FF.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((FF => FF?.[RF]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, FF.recycle(), this[tF] = void 0
      }
      has(FF) {
        const jF = this.$items.values();
        let pF, HF = !1;
        for (;
          (pF = jF.next()) && !pF.done;)
          if (FF === pF.value) {
            HF = !0;
            break
          } return HF
      }
      forEach(FF) {
        this.$items.forEach(((jF, pF, HF) => FF(jF, pF, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[sF].pause()
      }
      resumeTracking() {
        this[sF].resume()
      }
      untracked(FF) {
        return this[sF].untracked(FF)
      }
      get isTrackingPaused() {
        return this[sF].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(FF, jF) {}
      getIndex(FF) {
        return FF
      } [gF](FF) {
        return this.$items.get(FF)
      } [iF](FF) {
        this.$items.delete(FF)
      } [lF](FF, jF, pF) {
        let HF = null;
        if (this.$items.forEach(((oF, vF) => {
            FF.has(vF) ? pF(oF) : ((HF ??= []).push(vF), jF(oF, vF))
          })), null !== HF)
          for (let oF = 0; oF < HF.length; oF++) this[iF](HF[oF])
      } [JF]() {
        for (const FF in this.deletedItems) delete this.deletedItems[FF]
      }
      _dropView(FF) {
        xj(this, FF)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const FF = [];
        return this.forEach(((jF, pF) => {
          FF.push("function" === typeof jF.toJSON ? jF.toJSON() : jF)
        })), FF
      }
      clone(FF) {
        let jF;
        return FF ? jF = Object.assign(new tH, this) : (jF = new tH, this.forEach((FF => {
          FF[sF] ? jF.add(FF.clone()) : jF.add(FF)
        }))), jF
      }
    }
    bj("set", {
      constructor: tH
    });
    class KH {
      [sF];
      [tF];
      [ZF];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(FF) {
        (this._stream ??= Xj()).maxPerTick = FF
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(FF) {
        (this._stream ??= Xj()).priority = FF
      }
      static $isStream = !0;
      static[zF] = Vp;
      static[CF] = kp;
      static COLLECTION_KIND = wp;
      static[qF](FF, jF, pF) {
        if (!pF) return !0;
        const HF = FF[gF](jF);
        return void 0 !== HF && pF.isVisible(HF[sF])
      }
      static is(FF) {
        return FF && void 0 !== FF.stream
      }
      constructor() {
        Object.defineProperty(this, sF, {
          value: new Mp(this),
          enumerable: !1,
          writable: !0
        }), this[ZF] = void 0
      }
      static initializeForDecoder() {
        const FF = Object.create(KH.prototype);
        return FF.$items = new Map, FF.$nextPosition = 0, FF._itemIndex = new Map, FF[ZF] = void 0, Lp(FF), FF
      }
      add(FF) {
        if (this._itemIndex.has(FF)) return -1;
        const jF = this.$nextPosition++;
        this.$items.set(jF, FF), this._itemIndex.set(FF, jF);
        const pF = this[sF].root;
        return void 0 !== FF[sF] && FF[sF].setParent(this, pF, jF), void 0 !== pF && mj(this, pF, jF), jF
      }
      remove(FF) {
        const jF = this._itemIndex.get(FF);
        if (void 0 === jF) return !1;
        this._itemIndex.delete(FF), this.$items.delete(jF);
        const pF = this[sF].root;
        return void 0 !== pF && (Ij(this, pF, this[tF], jF), void 0 !== FF[sF] && pF.remove(FF[sF])), !0
      }
      has(FF) {
        return this._itemIndex.has(FF)
      }
      clear() {
        const FF = this[sF].root;
        if (void 0 !== FF) {
          ! function(FF, jF, pF) {
            const HF = FF._stream;
            if (void 0 !== HF) {
              HF.broadcastPending.clear();
              for (const FF of HF.sentBroadcast) HF.broadcastDeletes.add(FF);
              HF.sentBroadcast.clear(), jF.forEachActiveView((FF => {
                HF.pendingByView.get(FF.id)?.clear();
                const jF = HF.sentByView.get(FF.id);
                if (void 0 !== jF && jF.size > 0) {
                  let HF = FF.changes.get(pF);
                  void 0 === HF && (HF = new Map, FF.changes.set(pF, HF));
                  for (const FF of jF) HF.set(FF, oF.DELETE);
                  jF.clear()
                }
              }))
            }
          }(this, FF, this[tF]);
          for (const jF of this.$items.values()) void 0 !== jF[sF] && FF.remove(jF[sF])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(FF) {
        for (const [jF, pF] of this.$items) FF(pF, jF, this)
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
      setIndex(FF, jF) {}
      getIndex(FF) {
        return FF
      } [gF](FF) {
        return this.$items.get(FF)
      } [iF](FF) {
        const jF = this.$items.get(FF);
        void 0 !== jF && (this._itemIndex.delete(jF), this.$items.delete(FF))
      } [lF]() {} [JF]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const FF = [];
        return this.forEach((jF => {
          FF.push("function" === typeof jF?.toJSON ? jF.toJSON() : jF)
        })), FF
      }
      clone(FF) {
        if (FF) {
          return Object.assign(new KH, this)
        }
        const jF = new KH;
        return jF.maxPerTick = this.maxPerTick, this.forEach((FF => {
          jF.add("function" === typeof FF?.clone ? FF.clone() : FF)
        })), jF
      }
      _dropView(FF) {
        xj(this, FF)
      }
      _unregister() {}
    }
    bj("stream", {
      constructor: KH
    });
    class zH {
      [bF] = !0;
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
      constructor(FF) {
        this._type = FF
      }
      default (FF) {
        return this._default = FF, this._hasDefault = !0, this
      }
      view(FF) {
        return this._view = FF ?? -1, this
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
        const FF = this._type;
        if (FF && "object" === typeof FF && void 0 !== FF.array) throw new Error(Yj);
        return this._stream = !0, this
      }
      priority(FF) {
        return this._streamPriority = FF, this
      }
      deprecated() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = FF, this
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

    function CH(FF) {
      return null != FF && !0 === FF[bF]
    }

    function qH(FF) {
      return () => new zH(FF)
    }

    function gH(FF) {
      if (CH(FF)) {
        const jF = FF._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof jF?`use the type name instead: t.array("${jF}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return FF
    }

    function iH(FF) {
      return new zH({
        quantized: aj(FF)
      })
    }
    const lH = Object.freeze({
        string: qH("string"),
        number: qH("number"),
        boolean: qH("boolean"),
        int8: qH("int8"),
        uint8: qH("uint8"),
        int16: qH("int16"),
        uint16: qH("uint16"),
        int32: qH("int32"),
        uint32: qH("uint32"),
        int64: qH("int64"),
        uint64: qH("uint64"),
        float32: qH("float32"),
        float64: qH("float64"),
        bigint64: qH("bigint64"),
        biguint64: qH("biguint64"),
        ref: FF => new zH(FF),
        array: FF => new zH({
          array: gH(FF)
        }),
        map: FF => new zH({
          map: gH(FF)
        }),
        set: FF => new zH({
          set: gH(FF)
        }),
        collection: FF => new zH({
          collection: gH(FF)
        }),
        stream: FF => {
          const jF = new zH({
            stream: gH(FF)
          });
          return jF._stream = !0, jF
        },
        quantized: iH,
        angle: FF => iH({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: FF?.bits ?? 16
        })
      }),
      sH = -1;

    function ZH(FF) {
      return Bj.register(FF), FF
    }

    function yH() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sH;
      return function(jF, pF) {
        const HF = cj.initialize(jF.constructor);
        cj.setTag(HF, pF, FF)
      }
    }

    function JH(FF, jF) {
      const pF = cj.initialize(FF.constructor);
      cj.setUnreliable(pF, jF)
    }

    function RH(FF, jF) {
      const pF = cj.initialize(FF.constructor);
      cj.setPatchOnly(pF, jF)
    }

    function DH(FF, jF) {
      const pF = cj.initialize(FF.constructor);
      cj.setFullStateOnly(pF, jF)
    }

    function hH(FF, jF) {
      return function(pF, HF) {
        const oF = pF.constructor;
        if (!FF) throw new Error(`${oF.name}: @type() reference provided for "${HF}" is undefined. Make sure you don't have any circular dependencies.`);
        FF = Uj(FF, `${oF.name}.${HF}`), Bj.register(oF);
        const vF = Object.getPrototypeOf(oF)[Symbol.metadata],
          WF = cj.initialize(oF);
        let tF = WF[HF];
        if (void 0 !== WF[tF]) {
          if (WF[tF].deprecated) return;
          if (void 0 !== WF[tF].type) {
            const FF = new Error(`@colyseus/schema: Duplicate '${HF}' definition on '${oF.name}'.\nCheck @type() annotation`);
            throw new Error(`${FF.message} ${FF.stack.split("\n")[4].trim()}`)
          }
        } else tF = WF[QF] ?? (vF && vF[QF]) ?? -1, tF++;
        if (jF && jF.manual) cj.addField(WF, tF, HF, FF, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: jF,
            childType: pF
          } = Aj(FF);
          cj.addField(WF, tF, HF, FF, OH(HF, tF, pF, jF))
        }
        WF[OF][HF] && Object.defineProperty(pF, HF, WF[OF][HF]), ("string" === typeof FF || Vj(FF)) && (WF[XF] || Object.defineProperty(WF, XF, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), WF[XF][tF] = "string" === typeof FF ? jj[FF] : nj(FF.quantized))
      }
    }
    const bH = {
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

    function OH(FF, jF, pF, HF) {
      let vF;
      return vF = HF ? function(FF, jF, pF, HF) {
        const vF = HF.constructor === HH,
          WF = HF.constructor === vH;
        return function(FF) {
          const HF = this[hF],
            tF = HF[jF];
          if (FF !== tF) {
            if (void 0 !== FF && null !== FF) {
              if (!vF || FF instanceof HH)
                if (!WF || FF instanceof vH) FF[ZF] = pF;
                else {
                  const jF = new vH;
                  if (jF[ZF] = pF, FF instanceof Map) FF.forEach(((FF, pF) => jF.set(pF, FF)));
                  else
                    for (const pF in FF) jF.set(pF, FF[pF]);
                  FF = jF
                }
              else {
                const jF = new HH;
                jF[ZF] = pF, jF.push(...FF), FF = jF
              }
              const HF = this[sF],
                zF = this.constructor;
              void 0 !== tF && null !== tF && tF[sF] ? (HF.root?.remove(tF[sF]), zF[KF](HF, jF, oF.DELETE_AND_ADD)) : zF[KF](HF, jF, oF.ADD), FF[sF]?.setParent(this, HF.root, jF)
            } else void 0 !== tF && null !== tF && this[sF].delete(jF);
            HF[jF] = FF
          }
        }
      }(0, jF, pF, HF) : "string" === typeof pF ? function(FF, jF, pF) {
        const HF = bH[pF],
          vF = "string" === pF,
          WF = "boolean" === pF;
        return function(pF) {
          const tF = this[hF],
            zF = tF[jF];
          if (pF !== zF) {
            if (void 0 !== pF && null !== pF) {
              if (!WF && void 0 !== HF && typeof pF !== HF && (!vF || null !== pF)) {
                const jF = pF && pF.constructor ? ` (${pF.constructor.name})` : "";
                throw new Np(`a '${HF}' was expected, but '${JSON.stringify(pF)}'${jF} was provided in ${this.constructor.name}#${FF}`)
              }
              this.constructor[KF](this[sF], jF, oF.ADD)
            } else void 0 !== zF && null !== zF && this[sF].delete(jF);
            tF[jF] = pF
          }
        }
      }(FF, jF, pF) : Vj(pF) ? function(FF, jF, pF) {
        return function(HF) {
          const vF = this[hF],
            WF = vF[jF];
          if (void 0 !== HF && null !== HF) {
            if ("number" !== typeof HF) throw new Np(`a 'number' was expected, but '${JSON.stringify(HF)}' was provided in ${this.constructor.name}#${FF}`);
            if ((HF = dj(pF, Ej(pF, HF))) === WF) return;
            this.constructor[KF](this[sF], jF, oF.ADD)
          } else {
            if (HF === WF) return;
            void 0 !== WF && null !== WF && this[sF].delete(jF)
          }
          vF[jF] = HF
        }
      }(FF, jF, pF.quantized) : function(FF, jF, pF) {
        return function(HF) {
          const vF = this[hF],
            WF = vF[jF];
          if (HF !== WF) {
            if (void 0 !== HF && null !== HF) {
              FH(HF, pF, this, FF);
              const vF = this[sF],
                tF = this.constructor;
              void 0 !== WF && null !== WF && WF[sF] ? (vF.root?.remove(WF[sF]), tF[KF](vF, jF, oF.DELETE_AND_ADD)) : tF[KF](vF, jF, oF.ADD), HF[sF]?.setParent(this, vF.root, jF)
            } else void 0 !== WF && null !== WF && this[sF].delete(jF);
            vF[jF] = HF
          }
        }
      }(FF, jF, pF), {
        get: function() {
          return this[hF][jF]
        },
        set: vF,
        enumerable: !0,
        configurable: !0
      }
    }

    function YH() {
      let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(jF, pF) {
        const HF = cj.initialize(jF.constructor);
        cj.setDeprecated(HF, pF), FF && (HF[OF] ??= {}, HF[OF][pF] = {
          get: function() {
            throw new Error(`${pF} is deprecated.`)
          },
          set: function(FF) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(jF, pF, HF[OF][pF]))
      }
    }
    let XH = !1;

    function QH(FF, jF, pF) {
      XH || (XH = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let HF in jF) hH(jF[HF], pF)(FF.prototype, HF);
      return FF
    }

    function mH(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : MH;
      if (null == FF || "object" !== typeof FF) throw new Error(`schema(): first argument must be a fields object (got ${typeof FF}).`);
      const HF = {},
        oF = {},
        vF = {},
        WF = {},
        tF = (FF, jF) => {
          if (jF.hasDefault)((FF, jF) => {
            "function" === typeof jF ? WF[FF] = jF : jF && "function" === typeof jF.clone ? WF[FF] = () => jF.clone() : vF[FF] = jF
          })(FF, jF.default);
          else if (!jF.optional) {
            const pF = function(FF) {
              if (FF && "object" === typeof FF) {
                if (void 0 !== FF.array) return () => new HH;
                if (void 0 !== FF.map) return () => new vH;
                if (void 0 !== FF.set) return () => new tH;
                if (void 0 !== FF.collection) return () => new WH;
                if (void 0 !== FF.stream) return () => new KH
              } else if ("function" === typeof FF && MH.is(FF) && (!FF.prototype.initialize || 0 === FF.prototype.initialize.length)) return () => new FF
            }(jF.type);
            pF && (WF[FF] = pF)
          }
        },
        KF = {},
        zF = [],
        CF = [],
        qF = {},
        gF = [],
        iF = [],
        lF = {},
        sF = [];
      for (const hF in FF) {
        const pF = FF[hF],
          vF = `schema(${jF?`'${jF}'`:""}): field '${hF}'`;
        if (CH(pF)) {
          const FF = pF.toDefinition();
          if (FF.noSync) {
            if (void 0 !== FF.view || FF.unreliable || FF.patchOnly || FF.fullStateOnly || FF.stream) throw new Error(`${vF} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            tF(hF, FF);
            continue
          }
          if (FF.patchOnly && FF.fullStateOnly) throw new Error(`${vF} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const jF = Uj(FF.type, vF);
          if ("function" === typeof jF && !MH.is(jF)) throw new Error(`${vF} is a synced ref to non-Schema class '${jF.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          HF[hF] = jF, void 0 !== FF.view && (KF[hF] = FF.view), FF.unreliable && zF.push(hF), FF.patchOnly && CF.push(hF), FF.deprecated && (qF[hF] = FF.deprecatedThrows), FF.fullStateOnly && gF.push(hF), FF.stream && iF.push(hF), void 0 !== FF.streamPriority && (lF[hF] = FF.streamPriority), FF.optional && sF.push(hF), tF(hF, FF)
        } else {
          if ("function" !== typeof pF) throw new Error(`${vF} must be a t.* builder, Schema subclass, or method (got ${typeof pF}).`);
          MH.is(pF) ? (HF[hF] = pF, pF.prototype.initialize && 0 !== pF.prototype.initialize.length || (WF[hF] = () => new pF)) : oF[hF] = pF
        }
      }
      const ZF = FF => {
          for (const jF in vF) FF[jF] = vF[jF];
          for (const jF in WF) FF[jF] = WF[jF]()
        },
        yF = () => {
          const FF = {};
          return ZF(FF), FF
        },
        JF = "function" === typeof oF.initialize,
        RF = oF.initialize ?? pF._initialize,
        DF = class extends pF {
          constructor() {
            for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
            const oF = jF[0];
            void 0 === oF ? (super(), ZF(this)) : super(Object.assign(yF(), JF ? (FF => {
              const jF = Object.keys(HF),
                pF = {};
              for (const HF in FF) jF.includes(HF) || (pF[HF] = FF[HF]);
              return pF
            })(oF) : oF)), RF && new.target === DF && RF.apply(this, jF)
          }
        };
      jF && Object.defineProperty(DF, "name", {
        value: jF
      }), cj.setFields(DF, HF), DF._getDefaultValues = yF, DF._initialize = RF, Object.assign(DF.prototype, oF);
      for (const hF in KF) yH(KF[hF])(DF.prototype, hF);
      for (const hF of zF) JH(DF.prototype, hF);
      for (const hF of CF) RH(DF.prototype, hF);
      for (const hF in qF) YH(qF[hF])(DF.prototype, hF);
      if (gF.length > 0 || iF.length > 0) {
        const FF = DF[Symbol.metadata];
        for (const jF of gF) cj.setFullStateOnly(FF, jF);
        for (const jF of iF) cj.setStream(FF, jF);
        for (const jF in lF) cj.setStreamPriority(FF, jF, lF[jF])
      }
      if (sF.length > 0) {
        const FF = DF[Symbol.metadata];
        for (const jF of sF) FF[FF[jF]].optional = !0
      }
      return DF.extend = (FF, jF) => mH(FF, jF, DF), DF
    }

    function IH(FF) {
      const jF = FF[sF].root,
        pF = {
          ops: {},
          refs: []
        };
      let HF = jF.changes.next;
      for (; HF;) {
        const FF = HF.changeTree;
        void 0 !== FF ? (pF.refs.push(`refId#${FF.ref[tF]}`), FF.forEach(((FF, jF) => {
          if (FF < 0 || !jF) return;
          const HF = oF[jF];
          pF.ops[HF] || (pF.ops[HF] = 0), pF.ops[HF]++
        })), HF = HF.next) : HF = HF.next
      }
      return pF
    }
    class MH {
      static[zF] = fp;
      static[CF] = rp;
      [tF];
      [hF];
      static initialize(FF) {
        Object.defineProperty(FF, sF, {
          value: new Mp(FF),
          enumerable: !1,
          writable: !0
        }), FF[hF] = []
      }
      static initializeForDecoder() {
        const FF = Object.create(this.prototype);
        return Lp(FF), FF[hF] = [], FF
      }
      static reset(FF) {
        const jF = FF?.[sF];
        if (void 0 === jF || "function" !== typeof jF.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== jF.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${FF.constructor.name}) with multiple parents.`);
        FF[RF]()
      } [RF]() {
        const FF = this.constructor[Symbol.metadata],
          jF = FF?.[mF] ?? [],
          pF = this[hF];
        for (let HF = 0; HF < jF.length; HF++) {
          const FF = pF[jF[HF]];
          FF?.[RF]?.()
        }
        this[sF].recycle(), this[tF] = void 0
      }
      static is(FF) {
        const jF = FF[Symbol.metadata];
        return "object" === typeof jF && null !== jF
      }
      static isSchema(FF) {
        return "function" === typeof FF?.assign
      }
      static[KF](FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oF.ADD;
        FF.change(jF, pF)
      }
      static[qF](FF, jF, pF) {
        const HF = FF.constructor[Symbol.metadata],
          oF = HF[jF]?.tag;
        return void 0 === pF ? void 0 === oF : void 0 === oF || (oF === sH ? pF.isChangeTreeVisible(FF[sF]) : pF.hasTagOnTree(FF[sF], oF))
      }
      constructor(FF) {
        MH.initialize(this), FF && MH.assignProps(this, FF)
      }
      assign(FF) {
        return MH.assignProps(this, FF), this
      }
      static assignProps(FF, jF) {
        const pF = FF.constructor[Symbol.metadata];
        if (pF && void 0 !== pF[QF])
          for (let oF = 0; oF <= pF[QF]; oF++) {
            const HF = pF[oF];
            if (!HF) continue;
            const vF = jF[HF.name];
            void 0 !== vF && (FF[HF.name] = vF)
          }
        const HF = Object.keys(jF);
        for (let oF = 0; oF < HF.length; oF++) {
          const vF = HF[oF];
          pF && void 0 !== pF[vF] || (FF[vF] = jF[vF])
        }
      }
      restore(FF) {
        const jF = this.constructor[Symbol.metadata];
        for (const pF in jF) {
          const HF = jF[pF],
            oF = HF.name,
            vF = HF.type,
            WF = FF[oF];
          if (void 0 !== WF && null !== WF)
            if ("string" === typeof vF) this[oF] = WF;
            else if (MH.is(vF)) {
            const FF = new vF;
            FF.restore(WF), this[oF] = FF
          } else if ("object" === typeof vF) {
            const FF = Object.keys(vF)[0],
              jF = vF[FF];
            if ("map" === FF) {
              const FF = this[oF];
              for (const pF in WF)
                if (MH.is(jF)) {
                  const HF = new jF;
                  HF.restore(WF[pF]), FF.set(pF, HF)
                } else FF.set(pF, WF[pF])
            } else if ("array" === FF) {
              const FF = this[oF];
              for (let pF = 0; pF < WF.length; pF++)
                if (MH.is(jF)) {
                  const HF = new jF;
                  HF.restore(WF[pF]), FF.push(HF)
                } else FF.push(WF[pF])
            }
          }
        }
        return this
      }
      setDirty(FF, jF) {
        const pF = this.constructor[Symbol.metadata];
        this[sF].change(pF[pF[FF]].index, jF)
      }
      pauseTracking() {
        this[sF].pause()
      }
      resumeTracking() {
        this[sF].resume()
      }
      untracked(FF) {
        return this[sF].untracked(FF)
      }
      get isTrackingPaused() {
        return this[sF].paused
      }
      clone() {
        const FF = Object.create(this.constructor.prototype);
        MH.initialize(FF);
        const jF = this.constructor[Symbol.metadata];
        for (const pF in jF) {
          const HF = jF[pF].name;
          "object" === typeof this[HF] && "function" === typeof this[HF]?.clone ? FF[HF] = this[HF].clone() : FF[HF] = this[HF]
        }
        return FF
      }
      toJSON() {
        const FF = {},
          jF = this.constructor[Symbol.metadata];
        for (const pF in jF) {
          const HF = jF[pF],
            oF = HF.name;
          HF.deprecated || null === this[oF] || "undefined" === typeof this[oF] || (FF[oF] = "function" === typeof this[oF].toJSON ? this[oF].toJSON() : this[oF])
        }
        return FF
      }
      discardAllChanges() {
        this[sF].discardAll()
      } [gF](FF) {
        return this[this.constructor[Symbol.metadata][FF].name]
      } [iF](FF) {
        this[this.constructor[Symbol.metadata][FF].name] = void 0
      }
      static debugRefIds(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          HF = arguments.length > 3 ? arguments[3] : void 0,
          oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const vF = jF ? ` - ${JSON.stringify(FF.toJSON())}` : "",
          WF = FF[sF],
          KF = FF[tF],
          zF = HF ? HF.root.refCount[KF] : WF.refCount,
          CF = zF > 1 ? ` [\xd7${zF}]` : "";
        let qF = `${function(FF){return new Array(FF).fill(0).map(((jF,pF)=>pF===FF-1?"\u2514\u2500 ":"   ")).join("")}(pF)}${oF}${FF.constructor.name} (refId: ${KF})${CF}${vF}\n`;
        return WF.forEachChild(((oF, vF) => {
          let WF = vF;
          "number" === typeof vF && FF.$indexes && (WF = FF.$indexes.get(vF) ?? vF);
          const tF = void 0 !== FF.forEach && void 0 !== WF ? `["${WF}"]: ` : "";
          qF += this.debugRefIds(oF.ref, jF, pF + 1, HF, tF)
        })), qF
      }
      static debugRefIdEncodingOrder(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const pF = [],
          HF = FF[sF];
        if ("changes" === jF) {
          let FF = HF.root.changes?.next;
          for (; FF;) FF.changeTree && pF.push(FF.changeTree.ref[tF]), FF = FF.next;
          return pF
        }
        const oF = "allFilteredChanges" === jF,
          vF = new Set,
          WF = FF => {
            vF.has(FF) || (vF.add(FF), FF.isFiltered === oF && pF.push(FF.ref[tF]), FF.forEachChild(((FF, jF) => WF(FF))))
          };
        return WF(HF), pF
      }
      static debugRefIdsFromDecoder(FF) {
        return this.debugRefIds(FF.state, !1, 0, FF)
      }
      static debugChanges(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const pF = FF[sF],
          HF = jF ? "allChanges" : "changes";
        let vF = `${FF.constructor.name} (${FF[tF]}) -> .${HF}:\n`;
        return jF ? pF.forEachLive((FF => {
          vF += `- [${FF}]: ADD (${JSON.stringify(pF.getValue(Number(FF),!0))})\n`
        })) : pF.forEach(((FF, jF) => {
          FF < 0 || !jF || (vF += `- [${FF}]: ${oF[jF]} (${JSON.stringify(pF.getValue(Number(FF),!1))})\n`)
        })), vF
      }
    }
    vF(MH);
    const TH = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class LH {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const FF = {};
        for (const jF in this.changeTrees) FF[jF] = this.changeTrees[jF].refCount;
        return FF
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
      enqueueFilterRefresh(FF) {
        this.types.hasFilters && (FF.flags & mp || (FF.flags |= mp, this.pendingFilterRefresh.push(FF)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(FF) {
        this._freeViewIds.push(FF)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(FF) {
        this.activeViews.set(FF.id, new WeakRef(FF))
      }
      unregisterView(FF) {
        this.activeViews.delete(FF.id);
        const jF = FF.id;
        for (const pF of this.streamTrees) pF._dropView(jF)
      }
      forEachActiveView(FF) {
        for (const [jF, pF] of this.activeViews) {
          const HF = pF.deref();
          if (void 0 !== HF) FF(HF);
          else {
            this.activeViews.delete(jF);
            for (const FF of this.streamTrees) FF._dropView(jF)
          }
        }
      }
      registerStream(FF) {
        this.streamTrees.add(FF)
      }
      unregisterStream(FF) {
        this.streamTrees.delete(FF)
      }
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = FF, this.nextUniqueId = jF
      }
      add(FF) {
        const jF = FF.ref;
        void 0 === jF[tF] && (TH.value = this.nextUniqueId++, Object.defineProperty(jF, tF, TH));
        const pF = jF[tF],
          HF = void 0 === this.changeTrees[pF];
        HF && (this.changeTrees[pF] = FF), FF.needsRestage && (FF.needsRestage = !1, FF.forEachLiveWithCtx(FF, pp));
        const oF = HF ? 0 : FF.refCount;
        return FF.refCount = oF + 1, oF > 0 && this.enqueueFilterRefresh(FF), HF
      }
      remove(FF) {
        const jF = FF.refCount - 1;
        if (jF <= 0) {
          if (FF.root = void 0, delete this.changeTrees[FF.ref[tF]], FF.isStreamCollection) {
            const jF = FF.ref;
            jF._unregister?.(), this.unregisterStream(jF)
          }
          this.removeFromQueue(FF), this.removeFromUnreliableQueue(FF), FF.refCount = 0, FF.needsRestage = !0, FF.forEachChild(((jF, pF) => {
            jF.removeParent(FF.ref) && (void 0 === jF.parentRef || jF.refCount > 0 ? this.remove(jF) : this.moveNextToParent(jF))
          }))
        } else FF.refCount = jF, this.enqueueFilterRefresh(FF), this.recursivelyMoveNextToParent(FF);
        return jF
      }
      recursivelyMoveNextToParent(FF) {
        this.moveNextToParent(FF), FF.forEachChild(((FF, jF) => this.recursivelyMoveNextToParent(FF)))
      }
      moveNextToParent(FF) {
        FF.changesNode && this._moveNextToParentInList(this.changes, FF, FF.changesNode, "changesNode"), FF.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, FF, FF.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(FF, jF, pF, HF) {
        const oF = jF.parent;
        if (!oF || !oF[sF]) return;
        const vF = oF[sF][HF];
        vF && vF !== pF && (pF.position > vF.position || (pF.prev ? pF.prev.next = pF.next : FF.next = pF.next, pF.next ? pF.next.prev = pF.prev : FF.tail = pF.prev, pF.prev = FF.tail, pF.next = void 0, FF.tail.next = pF, FF.tail = pF, pF.position = FF.nextPosition++))
      }
      enqueueChangeTree(FF) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.changesNode) || (FF.changesNode = this._appendToList(this.changes, FF))
      }
      enqueueUnreliable(FF) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.unreliableChangesNode) || (FF.unreliableChangesNode = this._appendToList(this.unreliableChanges, FF))
      }
      _appendToList(FF, jF) {
        const pF = this._nodePool;
        let HF;
        return pF.length > 0 ? (HF = pF.pop(), HF.changeTree = jF, HF.next = void 0, HF.prev = void 0) : HF = {
          changeTree: jF,
          next: void 0,
          prev: void 0,
          position: 0
        }, FF.next ? (HF.prev = FF.tail, FF.tail.next = HF, FF.tail = HF) : (FF.nextPosition = 0, FF.next = HF, FF.tail = HF), HF.position = FF.nextPosition++, HF
      }
      releaseNode(FF) {
        FF.changeTree = void 0, FF.prev = void 0, FF.next = void 0, this._nodePool.push(FF)
      }
      removeFromQueue(FF) {
        return this._removeNode(this.changes, FF, FF.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(FF) {
        return this._removeNode(this.unreliableChanges, FF, FF.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(FF, jF, pF, HF) {
        return !(!pF || pF.changeTree !== jF) && (pF.prev ? pF.prev.next = pF.next : FF.next = pF.next, pF.next ? pF.next.prev = pF.prev : FF.tail = pF.prev, jF[HF] = void 0, this.releaseNode(pF), !0)
      }
    }

    function xH(FF, jF) {
      if (-1 === jF || jF >= FF.length) return !1;
      const pF = FF.length - 1;
      for (let HF = jF; HF < pF; HF++) FF[HF] = FF[HF + 1];
      return FF.length = pF, !0
    }

    function fH(FF, jF, pF) {
      const HF = ~pF,
        oF = FF.changeTrees;
      for (const vF in oF) {
        const FF = oF[vF],
          pF = FF.visibleViews;
        void 0 !== pF && jF < pF.length && (pF[jF] &= HF);
        const WF = FF.subscribedViews;
        void 0 !== WF && jF < WF.length && (WF[jF] &= HF);
        const tF = FF.tagViews;
        void 0 !== tF && tF.forEach((FF => {
          jF < FF.length && (FF[jF] &= HF)
        }))
      }
    }
    const aH = new FinalizationRegistry((FF => {
      let {
        root: jF,
        id: pF,
        slot: HF,
        bit: oF
      } = FF;
      fH(jF, HF, oF), jF.activeViews.delete(pF);
      for (const vF of jF.streamTrees) vF._dropView(pF);
      jF.releaseViewId(pF)
    }));

    function VH(FF) {
      if (void 0 === FF) return "undefined";
      if (null === FF) return "null";
      const jF = typeof FF;
      return "string" === jF ? JSON.stringify(FF.length > 30 ? `${FF.slice(0,30)}\u2026` : FF) : "object" !== jF && "function" !== jF ? `${jF} ${String(FF)}` : Array.isArray(FF) ? `Array(${FF.length})` : FF.constructor?.name ?? "Object"
    }
    class EH {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = FF, FF && (this.items = [])
      }
      _bindRoot(FF) {
        void 0 === this._root && (this._root = FF, this.id = FF.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), FF.registerView(this), aH.register(this, {
          root: FF,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), fH(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), aH.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(FF) {
        const jF = FF.visibleViews,
          pF = this._slot;
        return void 0 !== jF && pF < jF.length && 0 !== (jF[pF] & this._bit)
      }
      markVisible(FF) {
        const jF = this._slot;
        let pF = FF.visibleViews;
        for (void 0 === pF && (pF = FF.visibleViews = []); pF.length <= jF;) pF.push(0);
        pF[jF] |= this._bit
      }
      unmarkVisible(FF) {
        const jF = FF.visibleViews;
        if (void 0 === jF) return;
        const pF = this._slot;
        pF < jF.length && (jF[pF] &= ~this._bit)
      }
      isSubscribed(FF) {
        const jF = FF.subscribedViews,
          pF = this._slot;
        return void 0 !== jF && pF < jF.length && 0 !== (jF[pF] & this._bit)
      }
      _setSubscribed(FF) {
        const jF = this._slot;
        let pF = FF.subscribedViews;
        for (void 0 === pF && (pF = FF.subscribedViews = []); pF.length <= jF;) pF.push(0);
        pF[jF] |= this._bit
      }
      _clearSubscribed(FF) {
        const jF = FF.subscribedViews;
        if (void 0 === jF) return;
        const pF = this._slot;
        pF < jF.length && (jF[pF] &= ~this._bit)
      }
      hasTagOnTree(FF, jF) {
        const pF = FF.tagViews;
        if (void 0 === pF) return !1;
        const HF = this._slot,
          oF = this._bit;
        for (let vF = jF; 0 !== vF; vF &= vF - 1) {
          const FF = pF.get(vF & -vF);
          if (void 0 !== FF && HF < FF.length && 0 !== (FF[HF] & oF)) return !0
        }
        return !1
      }
      addTag(FF, jF) {
        if (jF === sH) return;
        let pF = FF.tagViews;
        void 0 === pF && (pF = FF.tagViews = new Map);
        const HF = this._slot,
          oF = this._bit;
        for (let vF = jF; vF > 0; vF &= vF - 1) {
          const FF = vF & -vF;
          let jF = pF.get(FF);
          for (void 0 === jF && (jF = [], pF.set(FF, jF)); jF.length <= HF;) jF.push(0);
          jF[HF] |= oF
        }
      }
      removeTag(FF, jF) {
        if (jF === sH) return;
        const pF = FF.tagViews;
        if (void 0 === pF) return;
        const HF = this._slot,
          oF = ~this._bit;
        for (let vF = jF; vF > 0; vF &= vF - 1) {
          const FF = pF.get(vF & -vF);
          void 0 !== FF && HF < FF.length && (FF[HF] &= oF)
        }
      }
      removeAllTagsOnTree(FF) {
        const jF = FF.tagViews;
        if (void 0 === jF) return;
        const pF = this._slot,
          HF = ~this._bit;
        jF.forEach((FF => {
          pF < FF.length && (FF[pF] &= HF)
        }))
      }
      add(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sH,
          pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(FF, jF, pF, !1)
      }
      _addImmediate(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sH;
        this._add(FF, jF, !0, !0)
      }
      _add(FF, jF, pF, HF) {
        const vF = FF?.[sF];
        if (!vF) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${VH(FF)}`), !1;
        const WF = vF.parent;
        if (!WF && 0 !== FF[tF]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${vF.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== vF.root && this._bindRoot(vF.root);
        const KF = WF?.[sF];
        if (!HF && KF?.isStreamCollection) return Lj(WF, this.id, vF.parentIndex), !0;
        const zF = FF.constructor[Symbol.metadata],
          CF = this.isVisible(vF);
        if (!this.iterable || !pF || CF && -1 !== this.items.indexOf(FF) || this.items.push(FF), this.markVisible(vF), pF && WF && this.addParentOf(vF, jF), !HF && vF.isStreamCollection) return !0;
        if (jF === sH && vF.isNew) return this._markSubtreeVisible(vF, jF), !1;
        let qF = this.changes.get(FF[tF]);
        void 0 === qF && (qF = new Map, this.changes.set(FF[tF], qF));
        let gF = !1;
        const iF = vF.encDescriptor.tags;
        if (vF.forEachChild(((FF, pF) => {
            const HF = iF[pF];
            if (void 0 !== HF) {
              if (!(HF === sH || jF !== sH && 0 !== (HF & jF))) return
            }
            this.add(FF.ref, jF, !1) && (gF = !0)
          })), jF !== sH) {
          this.addTag(vF, jF);
          const FF = zF?.[MF];
          if (void 0 !== FF)
            for (let pF = jF; pF > 0; pF &= pF - 1) FF[pF & -pF]?.forEach((FF => {
              vF.getChange(FF) !== oF.DELETE && qF.set(FF, oF.ADD)
            }))
        }
        if ((jF === sH || !CF) && (!vF.isNew || gF))
          if (vF.isArray && "string" !== typeof vF.refTarget[ZF]) vF.refTarget.items.length > 0 && (qF.set(-1, oF.ADD), gF = !0);
          else {
            const FF = vF.encDescriptor.tags;
            vF.forEachLive((pF => {
              const HF = FF[pF];
              (void 0 === HF || HF === sH || jF !== sH && 0 !== (HF & jF)) && (qF.set(pF, oF.ADD), gF = !0)
            }))
          } return gF
      }
      _markSubtreeVisible(FF, jF) {
        const pF = FF.encDescriptor.tags;
        FF.forEachChild(((FF, HF) => {
          const oF = pF[HF];
          if (void 0 !== oF) {
            if (!(oF === sH || jF !== sH && 0 !== (oF & jF))) return
          }
          FF.isNew ? (this.markVisible(FF), this._markSubtreeVisible(FF, jF)) : this._add(FF.ref, jF, !1, !1)
        }))
      }
      addParentOf(FF, jF) {
        const pF = FF.parent[sF],
          HF = FF.parentIndex;
        this.isVisible(pF) || this.markVisible(pF);
        const vF = pF.parent?.[sF];
        if (vF && this.addParentOf(pF, jF), pF.hasFilteredFields && pF.getChange(HF) !== oF.DELETE) {
          let vF = this.changes.get(pF.ref[tF]);
          void 0 === vF && (vF = new Map, this.changes.set(pF.ref[tF], vF));
          const WF = pF.encDescriptor.tags[HF];
          void 0 !== WF && WF !== sH && 0 !== (WF & jF) && this.addTag(pF, jF), vF.set(pF.isArray ? FF : HF, oF.ADD)
        }
      }
      _touchAncestorsOf(FF) {
        let jF = FF.parent?.[sF];
        if (void 0 === jF) return;
        const pF = [];
        for (; void 0 !== jF;) {
          if (jF.hasFilteredFields) {
            const FF = jF.ref[tF];
            if (this.changes.has(FF)) break;
            pF.push(jF)
          }
          jF = jF.parent?.[sF]
        }
        for (let HF = pF.length - 1; HF >= 0; HF--) this.changes.set(pF[HF].ref[tF], new Map)
      }
      remove(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sH,
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const HF = FF?.[sF];
        if (!HF) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${VH(FF)}`), this;
        const vF = HF.parent?.[sF];
        if (vF?.isStreamCollection) return this.unmarkVisible(HF), this.iterable && !pF && xH(this.items, this.items.indexOf(FF)),
          function(FF, jF, pF, HF, vF) {
            const WF = FF._stream;
            if (void 0 === WF) return !1;
            const tF = WF.pendingByView.get(jF);
            if (tF?.has(HF)) return tF.delete(HF), !1;
            const KF = WF.sentByView.get(jF);
            if (KF?.has(HF)) {
              KF.delete(HF);
              let FF = vF.get(pF);
              return void 0 === FF && (FF = new Map, vF.set(pF, FF)), FF.set(HF, oF.DELETE), !0
            }
          }(HF.parent, this.id, HF.parent[tF], HF.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(HF), this;
        if (HF.isStreamCollection) {
          this.unmarkVisible(HF), this.iterable && !pF && xH(this.items, this.items.indexOf(FF));
          const jF = HF.ref,
            vF = jF._stream;
          if (void 0 !== vF) {
            vF.pendingByView.get(this.id)?.clear();
            const FF = vF.sentByView.get(this.id);
            if (void 0 !== FF && FF.size > 0) {
              const pF = jF[tF];
              let HF = this.changes.get(pF);
              void 0 === HF && (HF = new Map, this.changes.set(pF, HF));
              for (const jF of FF) HF.set(jF, oF.DELETE);
              FF.clear()
            }
          }
          return this
        }
        this.unmarkVisible(HF), this.iterable && !pF && xH(this.items, this.items.indexOf(FF));
        const WF = HF.ref,
          KF = WF.constructor[Symbol.metadata],
          zF = WF[tF];
        this._touchAncestorsOf(HF);
        let CF = this.changes.get(zF);
        if (void 0 === CF && (CF = new Map, this.changes.set(zF, CF)), jF === sH) {
          const FF = HF.parent;
          if (FF && !cj.isValidInstance(FF) && HF.isFiltered) {
            const jF = vF.isArray ? HF : HF.parentIndex,
              pF = FF[tF];
            let WF = this.changes.get(pF);
            void 0 === WF ? (WF = new Map, this.changes.set(pF, WF)) : WF.get(jF) === oF.ADD && this._dropPendingEntries(HF), WF.set(jF, oF.DELETE), this._recursiveDeleteVisibleChangeTree(HF)
          } else KF?.[IF]?.forEach((FF => this._removeViewField(HF, CF, FF)))
        } else {
          const FF = KF?.[MF];
          if (void 0 !== FF)
            for (let pF = jF; pF > 0; pF &= pF - 1) FF[pF & -pF]?.forEach((FF => this._removeViewField(HF, CF, FF)))
        }
        return void 0 === jF ? this.removeAllTagsOnTree(HF) : this.removeTag(HF, jF), this
      }
      has(FF) {
        return this.isVisible(FF[sF])
      }
      hasTag(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sH;
        return this.hasTagOnTree(FF[sF], jF)
      }
      subscribe(FF, jF) {
        const pF = FF?.[sF];
        if (!pF) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${VH(FF)}`), this;
        if (void 0 === this._root && void 0 !== pF.root && this._bindRoot(pF.root), void 0 !== jF)
          if (pF.isStreamCollection) {
            const pF = Qj(FF);
            null === jF ? pF.priorityByView?.delete(this.id) : (pF.priorityByView ??= new Map).set(this.id, jF)
          } else {
            const jF = FF?.constructor?.name ?? "collection",
              HF = pF.parent;
            if (void 0 === HF) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${jF} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const FF = HF?.constructor?.[Symbol.metadata]?.[pF.parentIndex]?.name,
                oF = FF ? `${HF.constructor.name}#${FF}` : jF;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${oF} is a ${jF}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(pF)) return this;
        const HF = void 0 !== pF.parent && !this.isVisible(pF);
        if (HF ? (this.addParentOf(pF, sH), this._add(FF, sH, !1, !1)) : this.markVisible(pF), this._setSubscribed(pF), pF.isStreamCollection) {
          const jF = FF;
          pF.forEachChild(((FF, pF) => {
            Lj(jF, this.id, pF)
          }))
        } else HF || pF.forEachChild((FF => {
          this.markVisible(FF)
        }));
        return this
      }
      unsubscribe(FF) {
        const jF = FF?.[sF];
        if (!jF) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${VH(FF)}`), this;
        if (!this.isSubscribed(jF)) return this;
        this._clearSubscribed(jF);
        const pF = jF.ref[tF];
        if (jF.isStreamCollection) {
          const jF = FF._stream;
          if (void 0 !== jF) {
            jF.pendingByView.get(this.id)?.clear();
            const FF = jF.sentByView.get(this.id);
            if (void 0 !== FF && FF.size > 0) {
              let jF = this.changes.get(pF);
              void 0 === jF && (jF = new Map, this.changes.set(pF, jF));
              for (const pF of FF) jF.set(pF, oF.DELETE);
              FF.clear()
            }
          }
        } else {
          const FF = jF.isArray;
          let HF = this.changes.get(pF);
          jF.forEachChild(((jF, vF) => {
            void 0 === HF && (HF = new Map, this.changes.set(pF, HF)), HF.set(FF ? jF : vF, oF.DELETE), this.unmarkVisible(jF)
          }))
        }
        return this.unmarkVisible(jF), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let FF = 0, jF = this.items.length; FF < jF; FF++) this.remove(this.items[FF], sH, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(FF) {
        let jF = this.isVisible(FF);
        if (!jF && FF.isVisibilitySharedWithParent)
          if (this.isVisible(FF.parent[sF])) this.markVisible(FF), jF = !0;
          else
            for (let pF = FF.extraParents; void 0 !== pF; pF = pF.next) {
              const HF = pF.ref[sF];
              if (HF.isFiltered && this.isVisible(HF)) {
                this.markVisible(FF), jF = !0;
                break
              }
            }
        return jF
      }
      _recursiveDeleteVisibleChangeTree(FF) {
        FF.forEachChild((FF => {
          this.unmarkVisible(FF), this._recursiveDeleteVisibleChangeTree(FF)
        }))
      }
      _dropPendingEntries(FF) {
        this.changes.delete(FF.ref[tF]), FF.forEachChild((FF => this._dropPendingEntries(FF)))
      }
      _removeViewField(FF, jF, pF) {
        const HF = jF.get(pF) === oF.ADD;
        jF.set(pF, oF.DELETE);
        const vF = FF.ref[FF.encDescriptor.names[pF]],
          WF = vF?.[sF];
        WF && (this.unmarkVisible(WF), this._recursiveDeleteVisibleChangeTree(WF), HF && this._dropPendingEntries(WF))
      }
    }

    function dH(FF) {
      FF.structSwitchEmitted || (FF.shouldEmitSwitch && (FF.buffer[FF.it.offset++] = 255, jj.number(FF.buffer, FF.ref[tF], FF.it)), FF.structSwitchEmitted = !0)
    }

    function nH(FF, jF) {
      UH(FF, jF, oF.ADD)
    }

    function BH(FF, jF) {
      if (jF._fullSyncGen === FF.gen) return;
      jF._fullSyncGen = FF.gen;
      if (!FF.hasView || FF.view.isChangeTreeVisible(jF)) {
        const pF = jF.encDescriptor;
        FF.changeTree = jF, FF.ref = jF.ref, FF.encoder = pF.encoder, FF.filter = pF.filter, FF.metadata = pF.metadata, FF.treeIsFiltered = jF.isFiltered, FF.isSchema = pF.isSchema, FF.filterBitmask = pF.filterBitmask, FF.tags = pF.tags, FF.structSwitchEmitted = !1, FF.shouldEmitSwitch = FF.hasView || FF.it.offset > FF.initialOffset || jF !== FF.rootChangeTree, jF.isArray && jF.collDirty.size > 0 && (jF.flags |= 512), op(jF, FF, nH)
      }
      yp(jF, FF, AH)
    }

    function AH(FF, jF, pF) {
      BH(FF, jF)
    }

    function UH(FF, jF, pF) {
      if (jF < 0) {
        if (FF.treeIsFiltered !== FF.emitFiltered) return;
        return dH(FF), void(FF.buffer[FF.it.offset++] = 255 & Math.abs(jF))
      }
      if ((FF.isSchema ? FF.treeIsFiltered || (jF < 32 ? 0 !== (FF.filterBitmask & 1 << jF) : void 0 !== FF.tags[jF]) : FF.treeIsFiltered) !== FF.emitFiltered) return;
      const HF = FF.isEncodeAll ? oF.ADD : pF;
      void 0 !== HF && (void 0 === FF.filter || FF.filter(FF.ref, jF, FF.view)) && (dH(FF), FF.encoder(FF.self, FF.buffer, FF.changeTree, jF, HF, FF.it, FF.isEncodeAll, FF.hasView, FF.metadata))
    }

    function eH(FF, jF) {
      const pF = new Uint8Array(FF.length + jF.length);
      return pF.set(FF, 0), pF.set(jF, FF.length), pF
    }
    class GH {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(GH.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(FF, jF) {
        this.context = Bj.cache(FF.constructor), this.root = jF ?? new LH(this.context), this.setState(FF)
      }
      setState(FF) {
        this.state = FF, this.state[sF].setRoot(this.root)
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
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          jF = arguments.length > 1 ? arguments[1] : void 0,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.offset;
        return this._encodeChannel(FF, jF, pF, HF, !1)
      }
      encodeUnreliable() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          jF = arguments.length > 1 ? arguments[1] : void 0,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.offset;
        return this._encodeChannel(FF, jF, pF, HF, !0)
      }
      _encodeChannel(FF, jF, pF, HF, oF) {
        this.root.pendingFilterRefresh.length > 0 && Wp(this.root);
        const vF = void 0 !== jF,
          WF = this.state[sF],
          tF = this._encodeCtx;
        tF.self = this, tF.buffer = pF, tF.it = FF, tF.view = jF, tF.isEncodeAll = !1, tF.hasView = vF, tF.emitFiltered = vF;
        let KF = oF ? this.root.unreliableChanges : this.root.changes;
        for (; KF = KF.next;) {
          const pF = KF.changeTree;
          if (vF && !jF.isChangeTreeVisible(pF)) continue;
          const zF = oF ? pF.unreliableRecorder : pF;
          if (!zF || !zF.has()) continue;
          const CF = pF.encDescriptor;
          tF.changeTree = pF, tF.ref = pF.ref, tF.encoder = CF.encoder, tF.filter = CF.filter, tF.metadata = CF.metadata, tF.treeIsFiltered = pF.isFiltered, tF.isSchema = CF.isSchema, tF.filterBitmask = CF.filterBitmask, tF.tags = CF.tags, tF.structSwitchEmitted = !1, tF.isRootTree = pF === WF, tF.shouldEmitSwitch = vF || FF.offset > HF || !tF.isRootTree, zF.forEachWithCtx(tF, UH)
        }
        return oF || vF || !this._isStreamBroadcastMode || this._emitStreamBroadcast(pF, FF), FF.offset > pF.byteLength ? (pF = this._resizeBuffer(pF, FF.offset), FF.offset = HF, this._encodeChannel(FF, jF, pF, HF, oF)) : pF.subarray(0, FF.offset)
      }
      encodeFullSync(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : FF.offset;
        this.root.pendingFilterRefresh.length > 0 && Wp(this.root);
        const vF = void 0 !== HF,
          WF = this.state[sF],
          tF = this._encodeCtx;
        return tF.self = this, tF.buffer = jF, tF.it = FF, tF.view = HF, tF.isEncodeAll = !0, tF.hasView = vF, tF.emitFiltered = pF, tF.gen = ++this._fullSyncGen, tF.initialOffset = oF, tF.rootChangeTree = WF, BH(tF, WF), FF.offset > jF.byteLength ? (jF = this._resizeBuffer(jF, FF.offset), FF.offset = oF, this.encodeFullSync(FF, jF, pF, HF, oF)) : jF.subarray(0, FF.offset)
      }
      _resizeBuffer(FF, jF) {
        const pF = Math.ceil(jF / GH.BUFFER_SIZE) * GH.BUFFER_SIZE,
          HF = new Uint8Array(pF);
        return HF.set(FF), FF === this.sharedBuffer && (this.sharedBuffer = HF), HF
      }
      encodeAll() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(FF, jF, !1)
      }
      encodeAllView(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const oF = pF.offset;
        return HF = this.encodeFullSync(pF, HF, !0, FF, oF), eH(HF.subarray(0, jF), HF.subarray(oF, pF.offset))
      }
      ensureCapacity(FF, jF) {
        if (jF + GH.BUFFER_SIZE <= FF.byteLength) return FF;
        const pF = Math.ceil((jF + GH.BUFFER_SIZE) / GH.BUFFER_SIZE) * GH.BUFFER_SIZE,
          HF = new Uint8Array(pF);
        return HF.set(FF.subarray(0, jF)), FF === this.sharedBuffer && (this.sharedBuffer = HF), HF
      }
      encodeView(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          vF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const WF = pF.offset;
        this._emitStreamPriority(FF);
        for (const KF of FF.changes.keys()) {
          const jF = FF.changes.get(KF),
            vF = this.root.changeTrees[KF];
          if (void 0 === vF) {
            FF.changes.delete(KF);
            continue
          }
          if (0 === jF.size) continue;
          const WF = vF.encDescriptor,
            zF = WF.encoder,
            CF = WF.metadata,
            qF = vF.ref,
            iF = vF.refTarget;
          HF = this.ensureCapacity(HF, pF.offset), HF[pF.offset++] = 255, jj.number(HF, qF[tF], pF);
          for (const [KF, lF] of jF) {
            let jF;
            if (-1 === KF) {
              const FF = iF.tmpItems,
                jF = iF.deletedIndexes;
              for (let WF = 0; WF < FF.length; WF++) void 0 !== FF[WF] && !0 !== jF[WF] && zF(this, HF, vF, WF, oF.ADD, pF, !1, !0, CF);
              continue
            }
            if ("number" === typeof KF) jF = KF;
            else {
              const pF = KF.indexInParent(qF);
              if (void 0 === pF) continue;
              if (jF = pF, lF === oF.ADD && vF.getChange(jF) === oF.DELETE) {
                FF.changes.delete(KF.ref[tF]);
                continue
              }
            }
            zF(this, HF, vF, jF, void 0 !== iF[gF](jF) && lF || oF.DELETE, pF, !1, !0, CF)
          }
        }
        return FF.changes.clear(), HF = this.encode(pF, FF, HF), vF ? eH(HF.subarray(0, jF), HF.subarray(WF, pF.offset)) : HF.subarray(WF, pF.offset)
      }
      encodeUnreliableView(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const oF = pF.offset;
        return HF = this.encodeUnreliable(pF, FF, HF, oF), eH(HF.subarray(0, jF), HF.subarray(oF, pF.offset))
      }
      _emitStreamBroadcast(FF, jF) {
        const pF = this.root.streamTrees;
        for (const HF of pF) {
          const pF = HF,
            vF = pF[sF],
            WF = pF[tF];
          if (void 0 === WF) continue;
          const KF = pF._stream,
            zF = KF.broadcastDeletes,
            CF = KF.broadcastPending,
            qF = KF.sentBroadcast,
            iF = zF.size > 0,
            lF = CF.size > 0,
            ZF = vF.encDescriptor,
            yF = ZF.encoder,
            JF = ZF.metadata;
          if (iF || lF) {
            if (FF[jF.offset++] = 255, jj.number(FF, WF, jF), iF) {
              for (const pF of zF) yF(this, FF, vF, pF, oF.DELETE, jF, !1, !1, JF);
              zF.clear()
            }
            const HF = KF.maxPerTick,
              lF = [];
            let ZF = 0;
            const RF = [];
            for (const WF of CF) {
              if (ZF >= HF) break;
              const tF = pF[gF](WF);
              void 0 !== tF ? (yF(this, FF, vF, WF, oF.ADD, jF, !1, !1, JF), qF.add(WF), lF.push(tF), RF.push(WF), ZF++) : RF.push(WF)
            }
            for (const FF of RF) CF.delete(FF);
            for (const pF of lF) {
              const HF = pF[sF];
              if (void 0 === HF) continue;
              const vF = pF[tF];
              if (void 0 === vF) continue;
              FF[jF.offset++] = 255, jj.number(FF, vF, jF);
              const WF = HF.encDescriptor,
                KF = WF.encoder,
                zF = WF.metadata;
              HF.forEachLive((pF => {
                cj.hasUnreliableAtIndex(zF, pF) || KF(this, FF, HF, pF, oF.ADD, jF, !1, !1, zF)
              }))
            }
          }
          for (const HF of qF) {
            const oF = pF[gF](HF);
            if (void 0 === oF) continue;
            const vF = oF[sF];
            if (void 0 === vF || !vF.has()) continue;
            const WF = oF[tF];
            if (void 0 === WF) continue;
            FF[jF.offset++] = 255, jj.number(FF, WF, jF);
            const KF = vF.encDescriptor,
              zF = KF.encoder,
              CF = KF.metadata;
            vF.forEach(((pF, HF) => {
              pF < 0 || cj.hasUnreliableAtIndex(CF, pF) || zF(this, FF, vF, pF, HF, jF, !1, !1, CF)
            }))
          }
        }
      }
      _emitStreamPriority(FF) {
        const jF = this.root.streamTrees;
        if (0 === jF.size) return;
        const pF = FF.id;
        for (const HF of jF) {
          const jF = HF,
            vF = jF._stream,
            WF = vF.pendingByView.get(pF);
          if (void 0 === WF || 0 === WF.size) continue;
          const KF = vF.priorityByView?.get(pF),
            zF = void 0 !== KF,
            CF = vF.priority,
            qF = vF.maxPerTick,
            iF = [],
            lF = [];
          if (zF || void 0 !== CF) {
            const pF = [],
              HF = [];
            let oF = 0;
            for (const vF of WF) {
              const WF = jF[gF](vF);
              if (void 0 === WF) {
                lF.push(vF);
                continue
              }
              const tF = zF ? KF(WF) : CF(FF, WF);
              if (oF < qF) {
                let FF = oF++;
                for (; FF > 0 && HF[FF - 1] < tF;) HF[FF] = HF[FF - 1], pF[FF] = pF[FF - 1], FF--;
                HF[FF] = tF, pF[FF] = vF
              } else if (tF > HF[qF - 1]) {
                let FF = qF - 1;
                for (; FF > 0 && HF[FF - 1] < tF;) HF[FF] = HF[FF - 1], pF[FF] = pF[FF - 1], FF--;
                HF[FF] = tF, pF[FF] = vF
              }
            }
            for (let FF = 0; FF < oF; FF++) iF.push(pF[FF])
          } else
            for (const FF of WF) {
              if (iF.length >= qF) break;
              iF.push(FF)
            }
          for (const FF of lF) WF.delete(FF);
          const ZF = iF.length;
          let yF = vF.sentByView.get(pF);
          void 0 === yF && (yF = new Set, vF.sentByView.set(pF, yF));
          for (let pF = 0; pF < ZF; pF++) {
            const HF = iF[pF],
              vF = jF[gF](HF);
            if (void 0 === vF) {
              WF.delete(HF);
              continue
            }
            FF._addImmediate(vF);
            const KF = vF[sF];
            if (void 0 !== KF) {
              const jF = vF[tF];
              let pF = FF.changes.get(jF);
              void 0 === pF && (pF = new Map, FF.changes.set(jF, pF));
              const HF = KF.metadata;
              KF.forEachLive((FF => {
                cj.hasUnreliableAtIndex(HF, FF) || pF.set(FF, oF.ADD)
              }))
            }
            WF.delete(HF), yF.add(HF)
          }
        }
      }
      discardChanges() {
        const FF = this.root.changes;
        let jF = FF.next;
        const pF = this.root;
        for (; jF;) {
          const FF = jF.next;
          jF.changeTree.endEncode(), pF.releaseNode(jF), jF = FF
        }
        FF.next = void 0, FF.tail = void 0
      }
      discardUnreliableChanges() {
        const FF = this.root.unreliableChanges;
        let jF = FF.next;
        const pF = this.root;
        for (; jF;) {
          const FF = jF.next;
          jF.changeTree.endEncodeUnreliable(), pF.releaseNode(jF), jF = FF
        }
        FF.next = void 0, FF.tail = void 0
      }
      tryEncodeTypeId(FF, jF, pF, HF) {
        const oF = this.context.getTypeId(jF),
          vF = this.context.getTypeId(pF);
        void 0 !== vF ? oF !== vF && (FF[HF.offset++] = 213, jj.number(FF, vF, HF)) : console.warn(`@colyseus/schema WARNING: Class "${pF.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const FF = this.root;
        if (0 === FF.streamTrees.size) return !1;
        const jF = 0 === FF.activeViews.size;
        for (const pF of FF.streamTrees)
          if (jF ? Tj(pF) : Mj(pF, FF)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class SH extends Error {
      constructor(FF) {
        super(FF), this.name = "DecodingWarning"
      }
    }
    const wH = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class cH {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(FF, jF) {
        let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(FF, jF), void 0 === jF[tF] ? (wH.value = FF, Object.defineProperty(jF, tF, wH)) : jF[tF] !== FF && (jF[tF] = FF), pF && (this.refCount[FF] = (this.refCount[FF] || 0) + 1), this.deletedRefs.has(FF) && this.deletedRefs.delete(FF)
      }
      removeRef(FF) {
        const jF = this.refCount[FF];
        if (void 0 !== jF)
          if (0 !== jF)(this.refCount[FF] = jF - 1) <= 0 && this.deletedRefs.add(FF);
          else try {
            const jF = this.refs.get(FF);
            throw new SH(`trying to remove refId '${FF}' with 0 refCount (${jF.constructor.name}: ${JSON.stringify(jF)})`)
          } catch (Wo) {
            console.warn(Wo)
          } else try {
            throw new SH("trying to remove refId that doesn't exist: " + FF)
          } catch (Wo) {
            console.warn(Wo)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((FF => {
          if (this.refCount[FF] > 0) return;
          const jF = this.refs.get(FF),
            pF = jF.constructor[Symbol.metadata];
          if (null != pF)
            for (const HF in pF) {
              const FF = jF[pF[HF].name];
              if ("object" === typeof FF && FF) {
                const jF = FF[tF];
                void 0 === jF || this.deletedRefs.has(jF) || this.removeRef(jF)
              }
            } else "function" === typeof jF[ZF] && Array.from(jF.values()).forEach((FF => {
              const jF = FF[tF];
              void 0 === jF || this.deletedRefs.has(jF) || this.removeRef(jF)
            }));
          this.refs.delete(FF), delete this.refCount[FF], delete this.callbacks[FF]
        })), this.deletedRefs.clear()
      }
      addCallback(FF, jF, pF) {
        if (void 0 === FF) {
          const FF = "number" === typeof jF ? oF[jF] : jF;
          throw new Error(`Can't addCallback on '${FF}' (refId is undefined)`)
        }
        return this.callbacks[FF] || (this.callbacks[FF] = {}), this.callbacks[FF][jF] || (this.callbacks[FF][jF] = []), this.callbacks[FF][jF].push(pF), () => this.removeCallback(FF, jF, pF)
      }
      removeCallback(FF, jF, pF) {
        const HF = this.callbacks?.[FF]?.[jF]?.indexOf(pF);
        void 0 !== HF && -1 !== HF && xH(this.callbacks[FF][jF], HF)
      }
    }
    class uH {
      context;
      state;
      root;
      currentRefId = 0;
      RV;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(FF, jF) {
        this.setState(FF), this.context = jF || new Bj(FF.constructor)
      }
      setState(FF) {
        this.state = FF, this.root = new cH, this.root.addRef(0, FF)
      }
      decode(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const oF = void 0 !== this.RV ? [] : null,
          vF = this.root,
          WF = FF.byteLength;
        let tF = pF.constructor[CF];
        for (this.currentRefId = 0; jF.offset < WF;) {
          if (FF[jF.offset] == HF) {
            jF.offset++, pF[DF]?.();
            const HF = Rj.number(FF, jF),
              oF = vF.refs.get(HF);
            oF ? (pF = oF, tF = pF.constructor[CF], this.currentRefId = HF) : (console.error(`"refId" not found: ${HF}`, {
              previousRef: pF,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(FF, jF, WF));
            continue
          } - 1 !== tF(this, FF, jF, pF, oF) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(FF, jF, WF))
        }
        return pF[DF]?.(), null !== this.resyncVisited && function(FF, jF) {
          FF.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : Bp(FF, FF.state, new Set, jF)
        }(this, oF), null !== oF && this.RV?.(oF), vF.garbageCollectDeletedRefs(), oF
      }
      decodeResync(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(FF, jF)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(FF, jF, pF) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const oF = {
          offset: jF.offset
        };
        for (; jF.offset < pF && (FF[jF.offset] !== HF || (oF.offset = jF.offset + 1, !this.root.refs.has(Rj.number(FF, oF))));) jF.offset++
      }
      getInstanceType(FF, jF, pF) {
        let HF;
        if (213 === FF[jF.offset]) {
          jF.offset++;
          const pF = Rj.number(FF, jF);
          HF = this.context.get(pF)
        }
        return HF || pF
      }
      createInstanceOfType(FF) {
        return FF.initializeForDecoder()
      }
      removeChildRefs(FF, jF) {
        const pF = "string" !== typeof FF[ZF],
          HF = FF[tF];
        FF.forEach(((vF, WF) => {
          jF?.push({
            ref: FF,
            refId: HF,
            op: oF.DELETE,
            field: WF,
            value: void 0,
            previousValue: vF
          }), pF && this.root.removeRef(vF[tF])
        }))
      }
    }
    const rH = mH({
        min: lH.float64(),
        max: lH.float64(),
        bits: lH.uint8(),
        mode: lH.uint8()
      }, "QuantizedDescriptor"),
      kH = mH({
        name: lH.string(),
        type: lH.string(),
        referencedType: lH.number(),
        childPrimitive: lH.string(),
        quantized: lH.ref(rH).optional()
      }, "ReflectionField"),
      PH = mH({
        id: lH.number(),
        extendsId: lH.number(),
        fields: lH.array(kH)
      }, "ReflectionType"),
      NH = mH({
        types: lH.array(PH),
        rootType: lH.number()
      }, "Reflection");

    function Fo(FF) {
      const jF = FF.root,
        pF = jF.callbacks,
        HF = new WeakMap;
      let vF;

      function WF(FF, pF) {
        let zF = pF.instance?.constructor[Symbol.metadata] || FF,
          CF = pF.instance && "function" === typeof pF.instance.forEach || FF && !MH.is(FF);
        if (zF && !CF) {
          const FF = function(FF, oF, WF, KF) {
            return KF && void 0 !== pF.instance[oF] && !HF.has(vF) && WF(pF.instance[oF], void 0), jF.addCallback(FF[tF], oF, WF)
          };
          return new Proxy({
            listen: function(jF, oF) {
              let WF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (pF.instance) return FF(pF.instance, jF, oF, WF);
              {
                let tF = () => {};
                return pF.onInstanceAvailable(((pF, KF) => {
                  tF = FF(pF, jF, oF, WF && KF && !HF.has(vF))
                })), () => tF()
              }
            },
            onChange: function(FF) {
              return jF.addCallback(pF.instance[tF], oF.REPLACE, FF)
            },
            bindTo: function(FF, HF) {
              return HF || (HF = Object.keys(zF).map((FF => zF[FF].name))), jF.addCallback(pF.instance[tF], oF.REPLACE, (() => {
                HF.forEach((jF => FF[jF] = pF.instance[jF]))
              }))
            }
          }, {
            get(FF, jF) {
              const HF = zF[zF[jF]];
              if (HF) {
                const FF = pF.instance?.[jF],
                  oF = HF => {
                    const oF = KF(pF.instance).listen(jF, ((FF, jF) => {
                      HF(FF, !1), oF?.()
                    }), !1);
                    void 0 !== FF?.[tF] && HF(FF, !0)
                  };
                return WF(HF.type, {
                  instance: void 0 !== FF?.[tF] && FF,
                  parentInstance: pF.instance,
                  onInstanceAvailable: oF
                })
              }
              return FF[jF]
            },
            has: (FF, jF) => void 0 !== zF[jF],
            set(FF, jF, pF) {
              throw new Error("not allowed")
            },
            deleteProperty(FF, jF) {
              throw new Error("not allowed")
            }
          })
        } {
          const FF = function(FF, pF, WF) {
              return WF && FF.forEach(((FF, jF) => pF(FF, jF))), jF.addCallback(FF[tF], oF.ADD, ((FF, jF) => {
                HF.set(pF, !0), vF = pF, pF(FF, jF), HF.delete(pF), vF = void 0
              }))
            },
            WF = function(FF, pF) {
              return jF.addCallback(FF[tF], oF.DELETE, pF)
            },
            KF = function(FF, pF) {
              return jF.addCallback(FF[tF], oF.REPLACE, pF)
            };
          return new Proxy({
            rD: function(jF) {
              let oF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (pF.instance) return FF(pF.instance, jF, oF && !HF.has(vF));
              if (pF.onInstanceAvailable) {
                let WF = () => {};
                return pF.onInstanceAvailable(((pF, tF) => {
                  WF = FF(pF, jF, oF && tF && !HF.has(vF))
                })), () => WF()
              }
            },
            tV: function(FF) {
              if (pF.instance) return WF(pF.instance, FF);
              if (pF.onInstanceAvailable) {
                let jF = () => {};
                return pF.onInstanceAvailable((pF => {
                  jF = WF(pF, FF)
                })), () => jF()
              }
            },
            onChange: function(FF) {
              if (pF.instance) return KF(pF.instance, FF);
              if (pF.onInstanceAvailable) {
                let jF = () => {};
                return pF.onInstanceAvailable((pF => {
                  jF = KF(pF, FF)
                })), () => jF()
              }
            }
          }, {
            get(FF, jF) {
              if (!FF[jF]) throw new Error(`Can't access '${jF}' through callback proxy. access the instance directly.`);
              return FF[jF]
            },
            has: (FF, jF) => void 0 !== FF[jF],
            set(FF, jF, pF) {
              throw new Error("not allowed")
            },
            deleteProperty(FF, jF) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function KF(FF) {
        return WF(void 0, {
          instance: FF
        })
      }
      return FF.RV = function(FF) {
        const jF = new Set;
        for (let HF = 0, vF = FF.length; HF < vF; HF++) {
          const vF = FF[HF],
            WF = vF.refId,
            KF = vF.ref,
            zF = pF[WF];
          if (zF) {
            if ((vF.op & oF.DELETE) === oF.DELETE && MH.isSchema(vF.previousValue)) {
              const FF = pF[vF.previousValue[tF]]?.[oF.DELETE];
              for (let jF = FF?.length - 1; jF >= 0; jF--) FF[jF]()
            }
            if (MH.isSchema(KF)) {
              if (!jF.has(WF)) {
                const FF = zF?.[oF.REPLACE];
                for (let jF = FF?.length - 1; jF >= 0; jF--) FF[jF]()
              }
              if (zF.hasOwnProperty(vF.field)) {
                const FF = zF[vF.field];
                for (let jF = FF?.length - 1; jF >= 0; jF--) FF[jF](vF.value, vF.previousValue)
              }
            } else {
              if ((vF.op & oF.DELETE) === oF.DELETE) {
                if (void 0 !== vF.previousValue) {
                  const FF = zF[oF.DELETE];
                  for (let jF = FF?.length - 1; jF >= 0; jF--) FF[jF](vF.previousValue, vF.dynamicIndex ?? vF.field)
                }
                if ((vF.op & oF.ADD) === oF.ADD) {
                  const FF = zF[oF.ADD];
                  for (let jF = FF?.length - 1; jF >= 0; jF--) FF[jF](vF.value, vF.dynamicIndex ?? vF.field)
                }
              } else if ((vF.op & oF.ADD) === oF.ADD && vF.previousValue !== vF.value) {
                const FF = zF[oF.ADD];
                for (let jF = FF?.length - 1; jF >= 0; jF--) FF[jF](vF.value, vF.dynamicIndex ?? vF.field)
              }
              if (vF.value !== vF.previousValue && (void 0 !== vF.value || void 0 !== vF.previousValue)) {
                const FF = zF[oF.REPLACE];
                for (let jF = FF?.length - 1; jF >= 0; jF--) FF[jF](vF.value, vF.dynamicIndex ?? vF.field)
              }
            }
            jF.add(WF)
          }
        }
      }, KF
    }

    function jo(FF, jF) {
      FF.RV = jF
    }
    NH.encode = function(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const pF = FF.context,
        HF = new NH,
        oF = new GH(HF),
        vF = pF.schemas.get(FF.state.constructor);
      vF > 0 && (HF.rootType = vF);
      const WF = new Set,
        tF = {},
        KF = FF => {
          if (void 0 === FF.extendsId || WF.has(FF.extendsId)) {
            WF.add(FF.id), HF.types.push(FF);
            const jF = tF[FF.id];
            void 0 !== jF && (delete tF[FF.id], jF.forEach((FF => KF(FF))))
          } else void 0 === tF[FF.extendsId] && (tF[FF.extendsId] = []), tF[FF.extendsId].push(FF)
        };
      pF.schemas.forEach(((FF, jF) => {
        const HF = new PH;
        HF.id = Number(FF);
        const oF = Object.getPrototypeOf(jF);
        oF !== MH && (HF.extendsId = pF.schemas.get(oF));
        const vF = jF[Symbol.metadata];
        if (vF !== oF[Symbol.metadata]) {
          const FF = vF[QF] ?? -1;
          for (let jF = 0; jF <= FF; jF++) {
            const FF = vF[jF];
            if (void 0 === FF) continue;
            const oF = FF.name;
            if (!Object.prototype.hasOwnProperty.call(vF, oF)) continue;
            const WF = new kH;
            let tF;
            if (WF.name = oF, "string" === typeof FF.type) tF = FF.type;
            else if (Vj(FF.type)) {
              const jF = FF.type.quantized;
              tF = "quantized";
              const pF = new rH;
              pF.min = jF.min, pF.max = jF.max, pF.bits = jF.bits, pF.mode = jF.wrap ? 1 : 0, WF.quantized = pF
            } else {
              let jF;
              MH.is(FF.type) ? (tF = "ref", jF = FF.type) : (tF = Object.keys(FF.type)[0], "string" === typeof FF.type[tF] ? WF.childPrimitive = FF.type[tF] : jF = FF.type[tF]), WF.referencedType = jF ? pF.getTypeId(jF) : -1
            }
            WF.type = tF, HF.fields.push(WF)
          }
        }
        KF(HF)
      }));
      for (const zF in tF) tF[zF].forEach((FF => HF.types.push(FF)));
      return oF.encodeAll(jF).slice(0, jF.offset)
    }, NH.decode = function(FF, jF) {
      const pF = new NH;
      new uH(pF).decode(FF, jF);
      const HF = new Bj;
      pF.types.forEach((FF => {
        const jF = HF.get(FF.extendsId) ?? MH,
          pF = class extends jF {};
        Bj.register(pF), HF.add(pF, FF.id)
      }), {});
      pF.types.forEach((FF => {
        const jF = HF.get(FF.id),
          oF = cj.initialize(jF),
          vF = [];
        let WF = FF;
        do {
          vF.push(WF), WF = pF.types.find((FF => FF.id === WF.extendsId))
        } while (WF);
        let tF = 0;
        vF.reverse().forEach((FF => {
          ((FF, jF, pF) => {
            jF.fields.forEach(((jF, oF) => {
              const vF = pF + oF;
              if (void 0 !== jF.quantized) {
                const pF = jF.quantized;
                cj.addField(FF, vF, jF.name, {
                  quantized: aj({
                    min: pF.min,
                    max: pF.max,
                    bits: pF.bits,
                    mode: 1 === pF.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== jF.referencedType) {
                const pF = jF.type,
                  oF = HF.get(jF.referencedType) ?? jF.childPrimitive;
                "ref" === pF ? cj.addField(FF, vF, jF.name, oF) : cj.addField(FF, vF, jF.name, {
                  [pF]: oF
                })
              } else cj.addField(FF, vF, jF.name, jF.type)
            }))
          })(oF, FF, tF), tF += FF.fields.length
        }))
      }));
      const oF = new(HF.get(pF.rootType || 0));
      return new uH(oF, HF)
    }, NH.makeEncodable = function(FF) {
      const jF = FF[Symbol.metadata];
      if (!jF) return FF;
      const pF = jF[QF];
      if (void 0 === pF) return FF;
      for (let HF = 0; HF <= pF; HF++) {
        const pF = jF[HF];
        pF && cj.defineField(FF, jF, HF, pF.name, pF.type)
      }
      return Object.prototype.hasOwnProperty.call(FF, YF) && delete FF[YF], FF
    };
    class po {
      gq;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(FF) {
        this.gq = FF, this.gq.RV = this.RV.bind(this)
      }
      get callbacks() {
        return this.gq.root.callbacks
      }
      get state() {
        return this.gq.state
      }
      addCallback(FF, jF, pF) {
        return this.gq.root.addCallback(FF, jF, pF)
      }
      addCallbackOrWaitCollectionAvailable(FF, jF, pF, HF) {
        let vF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          WF = () => {};
        const KF = () => WF(),
          zF = FF[jF];
        if (zF && void 0 !== zF[tF]) return vF = vF && !1 === this.isTriggering, pF === oF.ADD && vF && zF.forEach(((FF, jF) => {
          HF(FF, jF)
        })), this.addCallback(zF[tF], pF, HF);
        {
          let oF;
          return oF = this.addCallback(FF[tF], jF, ((FF, jF) => {
            null !== FF && void 0 !== FF && (oF(), WF = this.addCallback(FF[tF], pF, HF))
          })), WF = oF, KF
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(FF, jF, pF) {
        let HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        HF = HF && !1 === this.isTriggering;
        const oF = FF[jF];
        return HF && null !== oF && void 0 !== oF && pF(oF, void 0), this.addCallback(FF[tF], jF, pF)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const FF = arguments.length <= 0 ? void 0 : arguments[0],
            jF = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(FF[tF], oF.REPLACE, jF)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], oF.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], oF.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      rD() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], oF.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], oF.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      tV() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], oF.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], oF.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(FF, jF, pF) {
        let HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const vF = FF.constructor[Symbol.metadata];
        pF || (pF = Object.keys(vF).filter((FF => !isNaN(Number(FF)))).map((FF => vF[FF].name)));
        const WF = () => {
          for (const HF of pF) {
            const pF = FF[HF];
            void 0 !== pF && (jF[HF] = pF)
          }
        };
        return HF && WF(), this.addCallback(FF[tF], oF.REPLACE, WF)
      }
      RV(FF) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let jF = 0, pF = FF.length; jF < pF; jF++) {
          const pF = FF[jF],
            HF = pF.refId,
            vF = pF.ref,
            WF = this.callbacks[HF];
          if (WF) {
            if ((pF.op & oF.DELETE) === oF.DELETE && MH.isSchema(pF.previousValue)) {
              const FF = pF.previousValue[tF],
                jF = this.callbacks[FF]?.[oF.DELETE];
              if (jF)
                for (let pF = jF.length - 1; pF >= 0; pF--) try {
                  jF[pF]()
                } catch (Wo) {
                  console.error(Wo)
                }
            }
            if (MH.isSchema(vF)) {
              if (!this.uniqueRefIds.has(HF)) {
                const FF = WF[oF.REPLACE];
                if (FF)
                  for (let jF = FF.length - 1; jF >= 0; jF--) try {
                    FF[jF]()
                  } catch (Wo) {
                    console.error(Wo)
                  }
              }
              const FF = WF[pF.field];
              if (FF)
                for (let jF = FF.length - 1; jF >= 0; jF--) try {
                  FF[jF](pF.value, pF.previousValue)
                } catch (Wo) {
                  console.error(Wo)
                }
            } else {
              const FF = pF.dynamicIndex ?? pF.field;
              if ((pF.op & oF.DELETE) === oF.DELETE) {
                if (void 0 !== pF.previousValue) {
                  const jF = WF[oF.DELETE];
                  if (jF)
                    for (let HF = jF.length - 1; HF >= 0; HF--) try {
                      jF[HF](pF.previousValue, FF)
                    } catch (Wo) {
                      console.error(Wo)
                    }
                }
                if ((pF.op & oF.ADD) === oF.ADD) {
                  const jF = WF[oF.ADD];
                  if (jF)
                    for (let HF = jF.length - 1; HF >= 0; HF--) try {
                      jF[HF](pF.value, FF)
                    } catch (Wo) {
                      console.error(Wo)
                    }
                }
              } else if ((pF.op & oF.ADD) === oF.ADD && pF.previousValue !== pF.value) {
                const jF = WF[oF.ADD];
                if (jF)
                  for (let HF = jF.length - 1; HF >= 0; HF--) try {
                    jF[HF](pF.value, FF)
                  } catch (Wo) {
                    console.error(Wo)
                  }
              }
              if (pF.value !== pF.previousValue) {
                const jF = WF[oF.REPLACE];
                if (jF)
                  for (let HF = jF.length - 1; HF >= 0; HF--) try {
                    jF[HF](FF, pF.value)
                  } catch (Wo) {
                    console.error(Wo)
                  }
              }
            }
            this.uniqueRefIds.add(HF)
          }
        }
        this.isTriggering = !1
      }
    }
    const Ho = {
      get(FF) {
        if (FF instanceof uH) return new po(FF);
        if ("gq" in FF.qJ) return new po(FF.qJ.gq);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(FF) {
        if (FF instanceof uH) return Fo(FF);
        if ("gq" in FF.qJ) return Fo(FF.qJ.gq);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (FF, jF) => jo(FF, jF)
    };
    class oo {
      _free = [];
      _factory;
      _maxSize;
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = FF, this._maxSize = jF.maxSize ?? 1 / 0;
        const pF = jF.preallocate ?? 0;
        for (let HF = 0; HF < pF; HF++) this._free.push(FF())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(FF) {
        MH.reset(FF), this._free.length < this._maxSize && this._free.push(FF)
      }
      get size() {
        return this._free.length
      }
    }

    function vo(FF) {
      return new oo((() => new FF), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    bj("map", {
      constructor: vH
    }), bj("array", {
      constructor: HH
    }), bj("set", {
      constructor: tH
    }), bj("collection", {
      constructor: WH
    })
  },
  10676: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      __addDisposableResource: () => VF,
      __assign: () => vF,
      __asyncDelegator: () => XF,
      __asyncGenerator: () => YF,
      __asyncValues: () => QF,
      __await: () => OF,
      __awaiter: () => lF,
      __classPrivateFieldGet: () => xF,
      __classPrivateFieldIn: () => aF,
      __classPrivateFieldSet: () => fF,
      __createBinding: () => ZF,
      __decorate: () => tF,
      __disposeResources: () => dF,
      __esDecorate: () => zF,
      __exportStar: () => yF,
      __extends: () => oF,
      __generator: () => sF,
      __importDefault: () => LF,
      __importStar: () => TF,
      __makeTemplateObject: () => mF,
      __metadata: () => iF,
      __param: () => KF,
      __propKey: () => qF,
      __read: () => RF,
      __rest: () => WF,
      __rewriteRelativeImportExtension: () => nF,
      __runInitializers: () => CF,
      __setFunctionName: () => gF,
      __spread: () => DF,
      __spreadArray: () => bF,
      __spreadArrays: () => hF,
      __values: () => JF,
      default: () => BF
    });
    var HF = function(FF, jF) {
      return HF = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(FF, jF) {
        FF.__proto__ = jF
      } || function(FF, jF) {
        for (var pF in jF) Object.prototype.hasOwnProperty.call(jF, pF) && (FF[pF] = jF[pF])
      }, HF(FF, jF)
    };

    function oF(FF, jF) {
      if ("function" !== typeof jF && null !== jF) throw new TypeError("Class extends value " + String(jF) + " is not a constructor or null");

      function pF() {
        this.constructor = FF
      }
      HF(FF, jF), FF.prototype = null === jF ? Object.create(jF) : (pF.prototype = jF.prototype, new pF)
    }
    var vF = function() {
      return vF = Object.assign || function(FF) {
        for (var jF, pF = 1, HF = arguments.length; pF < HF; pF++)
          for (var oF in jF = arguments[pF]) Object.prototype.hasOwnProperty.call(jF, oF) && (FF[oF] = jF[oF]);
        return FF
      }, vF.apply(this, arguments)
    };

    function WF(FF, jF) {
      var pF = {};
      for (var HF in FF) Object.prototype.hasOwnProperty.call(FF, HF) && jF.indexOf(HF) < 0 && (pF[HF] = FF[HF]);
      if (null != FF && "function" === typeof Object.getOwnPropertySymbols) {
        var oF = 0;
        for (HF = Object.getOwnPropertySymbols(FF); oF < HF.length; oF++) jF.indexOf(HF[oF]) < 0 && Object.prototype.propertyIsEnumerable.call(FF, HF[oF]) && (pF[HF[oF]] = FF[HF[oF]])
      }
      return pF
    }

    function tF(FF, jF, pF, HF) {
      var oF, vF = arguments.length,
        WF = vF < 3 ? jF : null === HF ? HF = Object.getOwnPropertyDescriptor(jF, pF) : HF;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) WF = Reflect.decorate(FF, jF, pF, HF);
      else
        for (var tF = FF.length - 1; tF >= 0; tF--)(oF = FF[tF]) && (WF = (vF < 3 ? oF(WF) : vF > 3 ? oF(jF, pF, WF) : oF(jF, pF)) || WF);
      return vF > 3 && WF && Object.defineProperty(jF, pF, WF), WF
    }

    function KF(FF, jF) {
      return function(pF, HF) {
        jF(pF, HF, FF)
      }
    }

    function zF(FF, jF, pF, HF, oF, vF) {
      function WF(FF) {
        if (void 0 !== FF && "function" !== typeof FF) throw new TypeError("Function expected");
        return FF
      }
      for (var tF, KF = HF.kind, zF = "getter" === KF ? "get" : "setter" === KF ? "set" : "value", CF = !jF && FF ? HF.static ? FF : FF.prototype : null, qF = jF || (CF ? Object.getOwnPropertyDescriptor(CF, HF.name) : {}), gF = !1, iF = pF.length - 1; iF >= 0; iF--) {
        var lF = {};
        for (var sF in HF) lF[sF] = "access" === sF ? {} : HF[sF];
        for (var sF in HF.access) lF.access[sF] = HF.access[sF];
        lF.addInitializer = function(FF) {
          if (gF) throw new TypeError("Cannot add initializers after decoration has completed");
          vF.push(WF(FF || null))
        };
        var ZF = (0, pF[iF])("accessor" === KF ? {
          get: qF.get,
          set: qF.set
        } : qF[zF], lF);
        if ("accessor" === KF) {
          if (void 0 === ZF) continue;
          if (null === ZF || "object" !== typeof ZF) throw new TypeError("Object expected");
          (tF = WF(ZF.get)) && (qF.get = tF), (tF = WF(ZF.set)) && (qF.set = tF), (tF = WF(ZF.init)) && oF.unshift(tF)
        } else(tF = WF(ZF)) && ("field" === KF ? oF.unshift(tF) : qF[zF] = tF)
      }
      CF && Object.defineProperty(CF, HF.name, qF), gF = !0
    }

    function CF(FF, jF, pF) {
      for (var HF = arguments.length > 2, oF = 0; oF < jF.length; oF++) pF = HF ? jF[oF].call(FF, pF) : jF[oF].call(FF);
      return HF ? pF : void 0
    }

    function qF(FF) {
      return "symbol" === typeof FF ? FF : "".concat(FF)
    }

    function gF(FF, jF, pF) {
      return "symbol" === typeof jF && (jF = jF.description ? "[".concat(jF.description, "]") : ""), Object.defineProperty(FF, "name", {
        configurable: !0,
        value: pF ? "".concat(pF, " ", jF) : jF
      })
    }

    function iF(FF, jF) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(FF, jF)
    }

    function lF(FF, jF, pF, HF) {
      return new(pF || (pF = Promise))((function(oF, vF) {
        function WF(FF) {
          try {
            KF(HF.next(FF))
          } catch (jF) {
            vF(jF)
          }
        }

        function tF(FF) {
          try {
            KF(HF.throw(FF))
          } catch (jF) {
            vF(jF)
          }
        }

        function KF(FF) {
          var jF;
          FF.done ? oF(FF.value) : (jF = FF.value, jF instanceof pF ? jF : new pF((function(FF) {
            FF(jF)
          }))).then(WF, tF)
        }
        KF((HF = HF.apply(FF, jF || [])).next())
      }))
    }

    function sF(FF, jF) {
      var pF, HF, oF, vF = {
          label: 0,
          sent: function() {
            if (1 & oF[0]) throw oF[1];
            return oF[1]
          },
          trys: [],
          ops: []
        },
        WF = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return WF.next = tF(0), WF.throw = tF(1), WF.return = tF(2), "function" === typeof Symbol && (WF[Symbol.iterator] = function() {
        return this
      }), WF;

      function tF(tF) {
        return function(KF) {
          return function(tF) {
            if (pF) throw new TypeError("Generator is already executing.");
            for (; WF && (WF = 0, tF[0] && (vF = 0)), vF;) try {
              if (pF = 1, HF && (oF = 2 & tF[0] ? HF.return : tF[0] ? HF.throw || ((oF = HF.return) && oF.call(HF), 0) : HF.next) && !(oF = oF.call(HF, tF[1])).done) return oF;
              switch (HF = 0, oF && (tF = [2 & tF[0], oF.value]), tF[0]) {
                case 0:
                case 1:
                  oF = tF;
                  break;
                case 4:
                  return vF.label++, {
                    value: tF[1],
                    done: !1
                  };
                case 5:
                  vF.label++, HF = tF[1], tF = [0];
                  continue;
                case 7:
                  tF = vF.ops.pop(), vF.trys.pop();
                  continue;
                default:
                  if (!(oF = (oF = vF.trys).length > 0 && oF[oF.length - 1]) && (6 === tF[0] || 2 === tF[0])) {
                    vF = 0;
                    continue
                  }
                  if (3 === tF[0] && (!oF || tF[1] > oF[0] && tF[1] < oF[3])) {
                    vF.label = tF[1];
                    break
                  }
                  if (6 === tF[0] && vF.label < oF[1]) {
                    vF.label = oF[1], oF = tF;
                    break
                  }
                  if (oF && vF.label < oF[2]) {
                    vF.label = oF[2], vF.ops.push(tF);
                    break
                  }
                  oF[2] && vF.ops.pop(), vF.trys.pop();
                  continue
              }
              tF = jF.call(FF, vF)
            } catch (KF) {
              tF = [6, KF], HF = 0
            } finally {
              pF = oF = 0
            }
            if (5 & tF[0]) throw tF[1];
            return {
              value: tF[0] ? tF[1] : void 0,
              done: !0
            }
          }([tF, KF])
        }
      }
    }
    var ZF = Object.create ? function(FF, jF, pF, HF) {
      void 0 === HF && (HF = pF);
      var oF = Object.getOwnPropertyDescriptor(jF, pF);
      oF && !("get" in oF ? !jF.__esModule : oF.writable || oF.configurable) || (oF = {
        enumerable: !0,
        get: function() {
          return jF[pF]
        }
      }), Object.defineProperty(FF, HF, oF)
    } : function(FF, jF, pF, HF) {
      void 0 === HF && (HF = pF), FF[HF] = jF[pF]
    };

    function yF(FF, jF) {
      for (var pF in FF) "default" === pF || Object.prototype.hasOwnProperty.call(jF, pF) || ZF(jF, FF, pF)
    }

    function JF(FF) {
      var jF = "function" === typeof Symbol && Symbol.iterator,
        pF = jF && FF[jF],
        HF = 0;
      if (pF) return pF.call(FF);
      if (FF && "number" === typeof FF.length) return {
        next: function() {
          return FF && HF >= FF.length && (FF = void 0), {
            value: FF && FF[HF++],
            done: !FF
          }
        }
      };
      throw new TypeError(jF ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function RF(FF, jF) {
      var pF = "function" === typeof Symbol && FF[Symbol.iterator];
      if (!pF) return FF;
      var HF, oF, vF = pF.call(FF),
        WF = [];
      try {
        for (;
          (void 0 === jF || jF-- > 0) && !(HF = vF.next()).done;) WF.push(HF.value)
      } catch (tF) {
        oF = {
          error: tF
        }
      } finally {
        try {
          HF && !HF.done && (pF = vF.return) && pF.call(vF)
        } finally {
          if (oF) throw oF.error
        }
      }
      return WF
    }

    function DF() {
      for (var FF = [], jF = 0; jF < arguments.length; jF++) FF = FF.concat(RF(arguments[jF]));
      return FF
    }

    function hF() {
      for (var FF = 0, jF = 0, pF = arguments.length; jF < pF; jF++) FF += arguments[jF].length;
      var HF = Array(FF),
        oF = 0;
      for (jF = 0; jF < pF; jF++)
        for (var vF = arguments[jF], WF = 0, tF = vF.length; WF < tF; WF++, oF++) HF[oF] = vF[WF];
      return HF
    }

    function bF(FF, jF, pF) {
      if (pF || 2 === arguments.length)
        for (var HF, oF = 0, vF = jF.length; oF < vF; oF++) !HF && oF in jF || (HF || (HF = Array.prototype.slice.call(jF, 0, oF)), HF[oF] = jF[oF]);
      return FF.concat(HF || Array.prototype.slice.call(jF))
    }

    function OF(FF) {
      return this instanceof OF ? (this.v = FF, this) : new OF(FF)
    }

    function YF(FF, jF, pF) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var HF, oF = pF.apply(FF, jF || []),
        vF = [];
      return HF = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), WF("next"), WF("throw"), WF("return", (function(FF) {
        return function(jF) {
          return Promise.resolve(jF).then(FF, zF)
        }
      })), HF[Symbol.asyncIterator] = function() {
        return this
      }, HF;

      function WF(FF, jF) {
        oF[FF] && (HF[FF] = function(jF) {
          return new Promise((function(pF, HF) {
            vF.push([FF, jF, pF, HF]) > 1 || tF(FF, jF)
          }))
        }, jF && (HF[FF] = jF(HF[FF])))
      }

      function tF(FF, jF) {
        try {
          (pF = oF[FF](jF)).value instanceof OF ? Promise.resolve(pF.value.v).then(KF, zF) : CF(vF[0][2], pF)
        } catch (HF) {
          CF(vF[0][3], HF)
        }
        var pF
      }

      function KF(FF) {
        tF("next", FF)
      }

      function zF(FF) {
        tF("throw", FF)
      }

      function CF(FF, jF) {
        FF(jF), vF.shift(), vF.length && tF(vF[0][0], vF[0][1])
      }
    }

    function XF(FF) {
      var jF, pF;
      return jF = {}, HF("next"), HF("throw", (function(FF) {
        throw FF
      })), HF("return"), jF[Symbol.iterator] = function() {
        return this
      }, jF;

      function HF(HF, oF) {
        jF[HF] = FF[HF] ? function(jF) {
          return (pF = !pF) ? {
            value: OF(FF[HF](jF)),
            done: !1
          } : oF ? oF(jF) : jF
        } : oF
      }
    }

    function QF(FF) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var jF, pF = FF[Symbol.asyncIterator];
      return pF ? pF.call(FF) : (FF = JF(FF), jF = {}, HF("next"), HF("throw"), HF("return"), jF[Symbol.asyncIterator] = function() {
        return this
      }, jF);

      function HF(pF) {
        jF[pF] = FF[pF] && function(jF) {
          return new Promise((function(HF, oF) {
            (function(FF, jF, pF, HF) {
              Promise.resolve(HF).then((function(jF) {
                FF({
                  value: jF,
                  done: pF
                })
              }), jF)
            })(HF, oF, (jF = FF[pF](jF)).done, jF.value)
          }))
        }
      }
    }

    function mF(FF, jF) {
      return Object.defineProperty ? Object.defineProperty(FF, "raw", {
        value: jF
      }) : FF.raw = jF, FF
    }
    var IF = Object.create ? function(FF, jF) {
        Object.defineProperty(FF, "default", {
          enumerable: !0,
          value: jF
        })
      } : function(FF, jF) {
        FF.default = jF
      },
      MF = function(FF) {
        return MF = Object.getOwnPropertyNames || function(FF) {
          var jF = [];
          for (var pF in FF) Object.prototype.hasOwnProperty.call(FF, pF) && (jF[jF.length] = pF);
          return jF
        }, MF(FF)
      };

    function TF(FF) {
      if (FF && FF.__esModule) return FF;
      var jF = {};
      if (null != FF)
        for (var pF = MF(FF), HF = 0; HF < pF.length; HF++) "default" !== pF[HF] && ZF(jF, FF, pF[HF]);
      return IF(jF, FF), jF
    }

    function LF(FF) {
      return FF && FF.__esModule ? FF : {
        default: FF
      }
    }

    function xF(FF, jF, pF, HF) {
      if ("a" === pF && !HF) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof jF ? FF !== jF || !HF : !jF.has(FF)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === pF ? HF : "a" === pF ? HF.call(FF) : HF ? HF.value : jF.get(FF)
    }

    function fF(FF, jF, pF, HF, oF) {
      if ("m" === HF) throw new TypeError("Private method is not writable");
      if ("a" === HF && !oF) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof jF ? FF !== jF || !oF : !jF.has(FF)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === HF ? oF.call(FF, pF) : oF ? oF.value = pF : jF.set(FF, pF), pF
    }

    function aF(FF, jF) {
      if (null === jF || "object" !== typeof jF && "function" !== typeof jF) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof FF ? jF === FF : FF.has(jF)
    }

    function VF(FF, jF, pF) {
      if (null !== jF && void 0 !== jF) {
        if ("object" !== typeof jF && "function" !== typeof jF) throw new TypeError("Object expected.");
        var HF, oF;
        if (pF) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          HF = jF[Symbol.asyncDispose]
        }
        if (void 0 === HF) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          HF = jF[Symbol.dispose], pF && (oF = HF)
        }
        if ("function" !== typeof HF) throw new TypeError("Object not disposable.");
        oF && (HF = function() {
          try {
            oF.call(this)
          } catch (FF) {
            return Promise.reject(FF)
          }
        }), FF.stack.push({
          value: jF,
          dispose: HF,
          async: pF
        })
      } else pF && FF.stack.push({
        async: !0
      });
      return jF
    }
    var EF = "function" === typeof SuppressedError ? SuppressedError : function(FF, jF, pF) {
      var HF = new Error(pF);
      return HF.name = "SuppressedError", HF.error = FF, HF.suppressed = jF, HF
    };

    function dF(FF) {
      function jF(jF) {
        FF.error = FF.hasError ? new EF(jF, FF.error, "An error was suppressed during disposal.") : jF, FF.hasError = !0
      }
      var pF, HF = 0;
      return function oF() {
        for (; pF = FF.stack.pop();) try {
          if (!pF.async && 1 === HF) return HF = 0, FF.stack.push(pF), Promise.resolve().then(oF);
          if (pF.dispose) {
            var vF = pF.dispose.call(pF.value);
            if (pF.async) return HF |= 2, Promise.resolve(vF).then(oF, (function(FF) {
              return jF(FF), oF()
            }))
          } else HF |= 1
        } catch (WF) {
          jF(WF)
        }
        if (1 === HF) return FF.hasError ? Promise.reject(FF.error) : Promise.resolve();
        if (FF.hasError) throw FF.error
      }()
    }

    function nF(FF, jF) {
      return "string" === typeof FF && /^\.\.?\//.test(FF) ? FF.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(FF, pF, HF, oF, vF) {
        return pF ? jF ? ".jsx" : ".js" : !HF || oF && vF ? HF + oF + "." + vF.toLowerCase() + "js" : FF
      })) : FF
    }
    const BF = {
      __extends: oF,
      __assign: vF,
      __rest: WF,
      __decorate: tF,
      __param: KF,
      __esDecorate: zF,
      __runInitializers: CF,
      __propKey: qF,
      __setFunctionName: gF,
      __metadata: iF,
      __awaiter: lF,
      __generator: sF,
      __createBinding: ZF,
      __exportStar: yF,
      __values: JF,
      __read: RF,
      __spread: DF,
      __spreadArrays: hF,
      __spreadArray: bF,
      __await: OF,
      __asyncGenerator: YF,
      __asyncDelegator: XF,
      __asyncValues: QF,
      __makeTemplateObject: mF,
      __importStar: TF,
      __importDefault: LF,
      __classPrivateFieldGet: xF,
      __classPrivateFieldSet: fF,
      __classPrivateFieldIn: aF,
      __addDisposableResource: VF,
      __disposeResources: dF,
      __rewriteRelativeImportExtension: nF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);