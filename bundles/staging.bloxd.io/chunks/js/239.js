export const id = 239;
export const ids = [239];
export const modules = {
  12256: (OO, yO) => {
    yO.discordURLBuilder = function(OO) {
      var yO;
      const EO = (null === (yO = null === window || void 0 === window ? void 0 : window.location) || void 0 === yO ? void 0 : yO.hostname) || "localhost",
        kO = OO.hostname.split("."),
        LO = !OO.hostname.includes("trycloudflare.com") && !OO.hostname.includes("discordsays.com") && kO.length > 2 ? `/${kO[0]}` : "";
      return OO.pathname.startsWith("/.proxy") ? `${OO.protocol}//${EO}${LO}${OO.pathname}${OO.search}` : `${OO.protocol}//${EO}/.proxy/colyseus${LO}${OO.pathname}${OO.search}`
    }
  },
  12243: (OO, yO, EO) => {
    var kO, LO, zO, nO, dO = EO(12152),
      BO = EO(12251),
      HO = EO(12215);
    kO = new WeakMap, LO = new WeakMap, zO = new WeakMap, nO = new WeakMap, yO.Auth = class {
      constructor(OO) {
        this.http = OO, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, kO.set(this, !1), LO.set(this, void 0), zO.set(this, void 0), nO.set(this, HO.createNanoEvents()), BO.getItem(this.settings.key, (OO => this.token = OO))
      }
      set token(OO) {
        this.http.authToken = OO
      }
      get token() {
        return this.http.authToken
      }
      onChange(OO) {
        const yO = dO.__classPrivateFieldGet(this, nO, "f").on("change", OO);
        return dO.__classPrivateFieldGet(this, kO, "f") || dO.__classPrivateFieldSet(this, LO, new Promise(((OO, yO) => {
          this.getUserData().then((OO => {
            this.emitChange(Object.assign(Object.assign({}, OO), {
              token: this.token
            }))
          })).catch((OO => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            OO()
          }))
        })), "f"), dO.__classPrivateFieldSet(this, kO, !0, "f"), yO
      }
      getUserData() {
        return dO.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(OO, yO, EO) {
        return dO.__awaiter(this, void 0, void 0, (function*() {
          const kO = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: OO,
              password: yO,
              options: EO
            }
          })).data;
          return this.emitChange(kO), kO
        }))
      }
      signInWithEmailAndPassword(OO, yO) {
        return dO.__awaiter(this, void 0, void 0, (function*() {
          const EO = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: OO,
              password: yO
            }
          })).data;
          return this.emitChange(EO), EO
        }))
      }
      signInAnonymously(OO) {
        return dO.__awaiter(this, void 0, void 0, (function*() {
          const yO = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: OO
            }
          })).data;
          return this.emitChange(yO), yO
        }))
      }
      sendPasswordResetEmail(OO) {
        return dO.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: OO
            }
          })).data
        }))
      }
      signInWithProvider(OO) {
        return dO.__awaiter(this, arguments, void 0, (function*(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((EO, kO) => {
            const LO = yO.width || 480,
              nO = yO.height || 768,
              BO = this.token ? `?token=${this.token}` : "",
              HO = `Login with ${OO[0].toUpperCase()+OO.substring(1)}`,
              QO = this.http.client.getHttpEndpoint(`${yO.prefix||`${this.settings.path}/provider`}/${OO}${BO}`),
              hO = screen.width / 2 - LO / 2,
              VO = screen.height / 2 - nO / 2;
            dO.__classPrivateFieldSet(this, zO, window.open(QO, HO, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + LO + ", height=" + nO + ", top=" + VO + ", left=" + hO), "f");
            const tO = OO => {
                void 0 === OO.data.user && void 0 === OO.data.token || (clearInterval(gO), dO.__classPrivateFieldGet(this, zO, "f").close(), dO.__classPrivateFieldSet(this, zO, void 0, "f"), window.removeEventListener("message", tO), void 0 !== OO.data.error ? kO(OO.data.error) : (EO(OO.data), this.emitChange(OO.data)))
              },
              gO = setInterval((() => {
                dO.__classPrivateFieldGet(this, zO, "f") && !dO.__classPrivateFieldGet(this, zO, "f").closed || (dO.__classPrivateFieldSet(this, zO, void 0, "f"), kO("xy"), window.removeEventListener("message", tO))
              }), 200);
            window.addEventListener("message", tO)
          }))
        }))
      }
      signOut() {
        return dO.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(OO) {
        void 0 !== OO.token && (this.token = OO.token, null === OO.token ? BO.removeItem(this.settings.key) : BO.setItem(this.settings.key, OO.token)), dO.__classPrivateFieldGet(this, nO, "f").emit("change", OO)
      }
    }
  },
  12143: (OO, yO, EO) => {
    var kO, LO = EO(12152),
      zO = EO(12156),
      nO = EO(12164),
      dO = EO(12234),
      BO = EO(12243),
      HO = EO(12256);
    class QO extends Error {
      constructor(OO, yO) {
        super(OO), this.code = yO, this.name = "MatchMakeError", Object.setPrototypeOf(this, QO.prototype)
      }
    }
    const hO = "undefined" !== typeof window && "undefined" !== typeof(null === (kO = null === window || void 0 === window ? void 0 : window.location) || void 0 === kO ? void 0 : kO.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class VO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hO,
          yO = arguments.length > 1 ? arguments[1] : void 0;
        var EO, kO;
        if ("string" === typeof OO) {
          const yO = OO.startsWith("/") ? new URL(OO, hO) : new URL(OO),
            EO = "https:" === yO.protocol || "wss:" === yO.protocol,
            kO = Number(yO.port || (EO ? 443 : 80));
          this.settings = {
            hostname: yO.hostname,
            pathname: yO.pathname,
            port: kO,
            secure: EO,
            searchParams: yO.searchParams.toString() || void 0
          }
        } else void 0 === OO.port && (OO.port = OO.secure ? 443 : 80), void 0 === OO.pathname && (OO.pathname = ""), this.settings = OO;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new dO.HTTP(this, (null === yO || void 0 === yO ? void 0 : yO.headers) || {}), this.auth = new BO.Auth(this.http), this.urlBuilder = null === yO || void 0 === yO ? void 0 : yO.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (kO = null === (EO = null === window || void 0 === window ? void 0 : window.location) || void 0 === EO ? void 0 : EO.hostname) || void 0 === kO ? void 0 : kO.includes("discordsays.com")) && (this.urlBuilder = HO.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(OO) {
        return LO.__awaiter(this, arguments, void 0, (function*(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            EO = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", OO, yO, EO)
        }))
      }
      create(OO) {
        return LO.__awaiter(this, arguments, void 0, (function*(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            EO = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", OO, yO, EO)
        }))
      }
      join(OO) {
        return LO.__awaiter(this, arguments, void 0, (function*(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            EO = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", OO, yO, EO)
        }))
      }
      joinById(OO) {
        return LO.__awaiter(this, arguments, void 0, (function*(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            EO = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", OO, yO, EO)
        }))
      }
      reconnect(OO, yO) {
        return LO.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof OO && "string" === typeof yO) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [EO, kO] = OO.split(":");
          if (!EO || !kO) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", EO, {
            reconnectionToken: kO
          }, yO)
        }))
      }
      consumeSeatReservation(OO, yO, EO) {
        return LO.__awaiter(this, void 0, void 0, (function*() {
          const kO = this.createRoom(OO.room.name, yO);
          kO.roomId = OO.room.roomId, kO.sessionId = OO.sessionId;
          const nO = {
            sessionId: kO.sessionId
          };
          OO.reconnectionToken && (nO.reconnectionToken = OO.reconnectionToken);
          const dO = EO || kO;
          return kO.connect(this.buildEndpoint(OO.room, nO, OO.protocol), OO.devMode && (() => LO.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${kO.roomId}'...`);
            let EO = 0;
            const zO = () => LO.__awaiter(this, void 0, void 0, (function*() {
              EO++;
              try {
                yield this.consumeSeatReservation(OO, yO, dO), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${kO.roomId}'`)
              } catch (LO) {
                EO < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${EO} out of 8)`), setTimeout(zO, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(zO, 2e3)
          }))), dO, OO, this.http.headers), new Promise(((OO, yO) => {
            const EO = (OO, EO) => yO(new zO.ServerError(OO, EO));
            dO.onError.once(EO), dO.onJoin.once((() => {
              dO.onError.remove(EO), setTimeout((() => {
                try {
                  const OO = [248, 231, 238, 152, 242, 25, 102, 32, 117, 153, 68, 122, 209, 26, 46, 234, 47, 204, 186, 247];
                  OO && dO.YK(128, new Uint8Array(OO))
                } catch {}
              }), 3e3), OO(dO)
            }))
          }))
        }))
      }
      createMatchMakeRequest(OO, yO) {
        return LO.__awaiter(this, arguments, void 0, (function*(OO, yO) {
          let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            kO = arguments.length > 3 ? arguments[3] : void 0,
            LO = arguments.length > 4 ? arguments[4] : void 0;
          const zO = (yield this.http.post(`matchmake/${OO}/${yO}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(EO)
          })).data;
          if (zO.error) throw new QO(zO.error, zO.code);
          return "reconnect" === OO && (zO.reconnectionToken = EO.reconnectionToken), yield this.consumeSeatReservation(zO, kO, LO)
        }))
      }
      createRoom(OO, yO) {
        return new nO.Lt(OO, yO)
      }
      buildEndpoint(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          kO = this.settings.searchParams || "";
        this.http.authToken && (yO._authToken = this.http.authToken);
        for (const nO in yO) yO.hasOwnProperty(nO) && (kO += (kO ? "&" : "") + `${nO}=${yO[nO]}`);
        "h3" === EO && (EO = "http");
        let LO = this.settings.secure ? `${EO}s://` : `${EO}://`;
        OO.publicAddress ? LO += `${OO.publicAddress}` : LO += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const zO = `${LO}/${OO.processId}/${OO.roomId}?${kO}`;
        return this.urlBuilder ? this.urlBuilder(new URL(zO)) : zO
      }
      getHttpEndpoint() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const yO = OO.startsWith("/") ? OO : `/${OO}`;
        let EO = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${yO}`;
        return this.settings.searchParams && (EO += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(EO)) : EO
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    VO.VERSION = "0.16.22", yO.Client = VO, yO.MatchMakeError = QO
  },
  12173: (OO, yO, EO) => {
    var kO = EO(12182),
      LO = EO(12195);
    yO.Connection = class {
      constructor(OO) {
        if (this.events = {}, "h3" === OO) this.transport = new kO.H3TransportTransport(this.events);
        else this.transport = new LO.WebSocketTransport(this.events)
      }
      connect(OO, yO) {
        this.transport.connect.call(this.transport, OO, yO)
      }
      send(OO) {
        this.transport.send(OO)
      }
      sendUnreliable(OO) {
        this.transport.sendUnreliable(OO)
      }
      close(OO, yO) {
        this.transport.close(OO, yO)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  12234: (OO, yO, EO) => {
    var kO = EO(12156);

    function LO(OO) {
      var yO = Object.create(null);
      return OO && Object.keys(OO).forEach((function(EO) {
        if ("default" !== EO) {
          var kO = Object.getOwnPropertyDescriptor(OO, EO);
          Object.defineProperty(yO, EO, kO.get ? kO : {
            enumerable: !0,
            get: function() {
              return OO[EO]
            }
          })
        }
      })), yO.default = OO, Object.freeze(yO)
    }
    var zO = LO(EO(12239));
    yO.HTTP = class {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = OO, this.headers = yO
      }
      get(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", OO, yO)
      }
      post(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", OO, yO)
      }
      del(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", OO, yO)
      }
      put(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", OO, yO)
      }
      request(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return zO[OO](this.client.getHttpEndpoint(yO), this.getOptions(EO)).catch((OO => {
          var yO;
          if (OO.aborted) throw new kO.AbortError("Request aborted");
          const EO = OO.statusCode,
            LO = (null === (yO = OO.data) || void 0 === yO ? void 0 : yO.error) || OO.statusMessage || OO.message;
          if (!EO && !LO) throw OO;
          throw new kO.ServerError(EO, LO)
        }))
      }
      getOptions(OO) {
        return OO.headers = Object.assign({}, this.headers, OO.headers), this.authToken && (OO.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (OO.withCredentials = !0), OO
      }
    }
  },
  12206: (OO, yO) => {
    var EO, kO;
    yO.Protocol = void 0, (EO = yO.Protocol || (yO.Protocol = {}))[EO.HANDSHAKE = 9] = "HANDSHAKE", EO[EO.JOIN_ROOM = 10] = "JOIN_ROOM", EO[EO.ERROR = 11] = "ERROR", EO[EO.LEAVE_ROOM = 12] = "LEAVE_ROOM", EO[EO.ROOM_DATA = 13] = "ROOM_DATA", EO[EO.ROOM_STATE = 14] = "ROOM_STATE", EO[EO.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", EO[EO.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", EO[EO.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", yO.ErrorCode = void 0, (kO = yO.ErrorCode || (yO.ErrorCode = {}))[kO.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", kO[kO.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", kO[kO.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", kO[kO.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", kO[kO.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", kO[kO.AUTH_FAILED = 4215] = "AUTH_FAILED", kO[kO.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  12164: (OO, yO, EO) => {
    var kO = EO(12173),
      LO = EO(12206),
      zO = EO(12213),
      nO = EO(12215),
      dO = EO(12218),
      BO = EO(12186),
      HO = EO(12220),
      QO = EO(12156),
      hO = EO(12228);
    class VO {
      constructor(OO, yO) {
        this.onStateChange = dO.createSignal(), this.onError = dO.createSignal(), this.lR = dO.createSignal(), this.onJoin = dO.createSignal(), this.hasJoined = !1, this.onMessageHandlers = nO.createNanoEvents(), this.roomId = null, this.name = OO, this.packr = new hO.Packr, this.packr.encode(void 0), yO && (this.jU = new(zO.getSerializer("schema")), this.rootSchema = yO, this.jU.state = new yO), this.onError(((OO, yO) => {
          var EO;
          return null === (EO = console.warn) || void 0 === EO ? void 0 : EO.call(console, `colyseus.js - onError => (${OO}) ${yO}`)
        })), this.lR((() => this.nV()))
      }
      connect(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          LO = arguments.length > 3 ? arguments[3] : void 0,
          zO = arguments.length > 4 ? arguments[4] : void 0;
        const nO = new kO.Connection(LO.protocol);
        if (EO.connection = nO, nO.events.onmessage = VO.prototype.onMessageCallback.bind(EO), nO.events.onclose = function(OO) {
            var kO;
            if (!EO.hasJoined) return null === (kO = console.warn) || void 0 === kO || kO.call(console, `Room connection was closed unexpectedly (${OO.code}): ${OO.reason}`), void EO.onError.invoke(OO.code, OO.reason);
            OO.code === QO.CloseCode.DEVMODE_RESTART && yO ? yO() : (EO.lR.invoke(OO.code, OO.reason), EO.destroy())
          }, nO.events.onerror = function(OO) {
            var yO;
            null === (yO = console.warn) || void 0 === yO || yO.call(console, `Room, onError (${OO.code}): ${OO.reason}`), EO.onError.invoke(OO.code, OO.reason)
          }, "h3" === LO.protocol) {
          const yO = new URL(OO);
          nO.connect(yO.origin, LO)
        } else nO.connect(OO, zO)
      }
      leave() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((yO => {
          this.lR((OO => yO(OO))), this.connection ? OO ? (this.packr.buffer[0] = LO.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.lR.invoke(QO.CloseCode.CONSENTED)
        }))
      }
      LV(OO, yO) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(OO), yO)
      }
      send(OO, yO) {
        const EO = {
          offset: 1
        };
        this.packr.buffer[0] = LO.Protocol.ROOM_DATA, "string" === typeof OO ? BO.encode.string(this.packr.buffer, OO, EO) : BO.encode.number(this.packr.buffer, OO, EO), this.packr.position = 0;
        const kO = void 0 !== yO ? this.packr.pack(yO, 2048 + EO.offset) : this.packr.buffer.subarray(0, EO.offset);
        this.connection.send(kO)
      }
      sendUnreliable(OO, yO) {
        const EO = {
          offset: 1
        };
        this.packr.buffer[0] = LO.Protocol.ROOM_DATA, "string" === typeof OO ? BO.encode.string(this.packr.buffer, OO, EO) : BO.encode.number(this.packr.buffer, OO, EO), this.packr.position = 0;
        const kO = void 0 !== yO ? this.packr.pack(yO, 2048 + EO.offset) : this.packr.buffer.subarray(0, EO.offset);
        this.connection.sendUnreliable(kO)
      }
      YK(OO, yO) {
        const EO = {
          offset: 1
        };
        if (this.packr.buffer[0] = LO.Protocol.ROOM_DATA_BYTES, "string" === typeof OO ? BO.encode.string(this.packr.buffer, OO, EO) : BO.encode.number(this.packr.buffer, OO, EO), yO.byteLength + EO.offset > this.packr.buffer.byteLength) {
          const OO = new Uint8Array(EO.offset + yO.byteLength);
          OO.set(this.packr.buffer), this.packr.useBuffer(OO)
        }
        this.packr.buffer.set(yO, EO.offset), this.connection.send(this.packr.buffer.subarray(0, EO.offset + yO.byteLength))
      }
      get state() {
        return this.jU.getState()
      }
      nV() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.lR.clear(), this.onMessageHandlers.events = {}, this.jU instanceof HO.Aq && (this.jU.Uh.root.callbacks = {})
      }
      onMessageCallback(OO) {
        const yO = new Uint8Array(OO.data),
          EO = {
            offset: 1
          },
          kO = yO[0];
        if (kO === LO.Protocol.JOIN_ROOM) {
          const OO = BO.decode.utf8Read(yO, EO, yO[EO.offset++]);
          if (this.serializerId = BO.decode.utf8Read(yO, EO, yO[EO.offset++]), !this.jU) {
            const OO = zO.getSerializer(this.serializerId);
            this.jU = new OO
          }
          yO.byteLength > EO.offset && this.jU.handshake && this.jU.handshake(yO, EO), this.reconnectionToken = `${this.roomId}:${OO}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = LO.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (kO === LO.Protocol.ERROR) {
          const OO = BO.decode.number(yO, EO),
            kO = BO.decode.string(yO, EO);
          this.onError.invoke(OO, kO)
        } else if (kO === LO.Protocol.LEAVE_ROOM) this.leave();
        else if (kO === LO.Protocol.ROOM_STATE) this.jU.setState(yO, EO), this.onStateChange.invoke(this.jU.getState());
        else if (kO === LO.Protocol.ROOM_STATE_PATCH) this.jU.patch(yO, EO), this.onStateChange.invoke(this.jU.getState());
        else if (kO === LO.Protocol.ROOM_DATA) {
          const OO = BO.decode.stringCheck(yO, EO) ? BO.decode.string(yO, EO) : BO.decode.number(yO, EO),
            kO = yO.byteLength > EO.offset ? hO.unpack(yO, {
              start: EO.offset
            }) : void 0;
          this.dispatchMessage(OO, kO)
        } else if (kO === LO.Protocol.ROOM_DATA_BYTES) {
          const OO = BO.decode.stringCheck(yO, EO) ? BO.decode.string(yO, EO) : BO.decode.number(yO, EO);
          this.dispatchMessage(OO, yO.subarray(EO.offset))
        }
      }
      dispatchMessage(OO, yO) {
        var EO;
        const kO = this.getMessageHandlerKey(OO);
        this.onMessageHandlers.events[kO] ? this.onMessageHandlers.emit(kO, yO) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", OO, yO) : null === (EO = console.warn) || void 0 === EO || EO.call(console, `colyseus.js: onMessage() not registered for type '${OO}'.`)
      }
      destroy() {
        this.jU && this.jU.teardown()
      }
      getMessageHandlerKey(OO) {
        switch (typeof OO) {
          case "string":
            return OO;
          case "number":
            return `i${OO}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    yO.Lt = VO
  },
  12251: (OO, yO, EO) => {
    var kO = EO(12152);
    let LO;

    function zO() {
      if (!LO) try {
        LO = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (OO) {}
      return LO || "undefined" === typeof globalThis.indexedDB || (LO = new nO), LO || (LO = {
        cache: {},
        setItem: function(OO, yO) {
          this.cache[OO] = yO
        },
        getItem: function(OO) {
          this.cache[OO]
        },
        removeItem: function(OO) {
          delete this.cache[OO]
        }
      }), LO
    }
    class nO {
      constructor() {
        this.dbPromise = new Promise((OO => {
          const yO = indexedDB.open("_colyseus_storage", 1);
          yO.onupgradeneeded = () => yO.result.createObjectStore("store"), yO.onsuccess = () => OO(yO.result)
        }))
      }
      tx(OO, yO) {
        return kO.__awaiter(this, void 0, void 0, (function*() {
          const EO = (yield this.dbPromise).transaction("store", OO).objectStore("store");
          return yO(EO)
        }))
      }
      setItem(OO, yO) {
        return this.tx("readwrite", (EO => EO.put(yO, OO))).then()
      }
      getItem(OO) {
        return kO.__awaiter(this, void 0, void 0, (function*() {
          const yO = yield this.tx("readonly", (yO => yO.get(OO)));
          return new Promise((OO => {
            yO.onsuccess = () => OO(yO.result)
          }))
        }))
      }
      removeItem(OO) {
        return this.tx("readwrite", (yO => yO.delete(OO))).then()
      }
    }
    yO.getItem = function(OO, yO) {
      const EO = zO().getItem(OO);
      "undefined" !== typeof Promise && EO instanceof Promise ? EO.then((OO => yO(OO))) : yO(EO)
    }, yO.removeItem = function(OO) {
      zO().removeItem(OO)
    }, yO.setItem = function(OO, yO) {
      zO().setItem(OO, yO)
    }
  },
  12215: (OO, yO) => {
    yO.createNanoEvents = () => ({
      emit(OO) {
        let yO = this.events[OO] || [];
        for (var EO = arguments.length, kO = new Array(EO > 1 ? EO - 1 : 0), LO = 1; LO < EO; LO++) kO[LO - 1] = arguments[LO];
        for (let zO = 0, nO = yO.length; zO < nO; zO++) yO[zO](...kO)
      },
      events: {},
      on(OO, yO) {
        var EO;
        return (null === (EO = this.events[OO]) || void 0 === EO ? void 0 : EO.push(yO)) || (this.events[OO] = [yO]), () => {
          var EO;
          this.events[OO] = null === (EO = this.events[OO]) || void 0 === EO ? void 0 : EO.filter((OO => yO !== OO))
        }
      }
    })
  },
  12218: (OO, yO) => {
    class EO {
      constructor() {
        this.handlers = []
      }
      register(OO) {
        return this.handlers.push(OO), this
      }
      invoke() {
        for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
        this.handlers.forEach((OO => OO.apply(this, yO)))
      }
      invokeAsync() {
        for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
        return Promise.all(this.handlers.map((OO => OO.apply(this, yO))))
      }
      remove(OO) {
        const yO = this.handlers.indexOf(OO);
        this.handlers[yO] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    yO.EventEmitter = EO, yO.createSignal = function() {
      const OO = new EO;

      function yO(yO) {
        return OO.register(yO, null === this)
      }
      return yO.once = yO => {
        const EO = function() {
          for (var kO = arguments.length, LO = new Array(kO), zO = 0; zO < kO; zO++) LO[zO] = arguments[zO];
          yO.apply(this, LO), OO.remove(EO)
        };
        OO.register(EO)
      }, yO.remove = yO => OO.remove(yO), yO.invoke = function() {
        return OO.invoke(...arguments)
      }, yO.invokeAsync = function() {
        return OO.invokeAsync(...arguments)
      }, yO.clear = () => OO.clear(), yO
    }
  },
  12156: (OO, yO) => {
    var EO;
    yO.CloseCode = void 0, (EO = yO.CloseCode || (yO.CloseCode = {}))[EO.CONSENTED = 4e3] = "CONSENTED", EO[EO.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class kO extends Error {
      constructor(OO, yO) {
        super(yO), this.name = "ServerError", this.code = OO
      }
    }
    class LO extends Error {
      constructor(OO) {
        super(OO), this.name = "AbortError"
      }
    }
    yO.AbortError = LO, yO.ServerError = kO
  },
  12134: (OO, yO, EO) => {
    EO(12137);
    var kO = EO(12143),
      LO = EO(12206),
      zO = EO(12164),
      nO = EO(12243),
      dO = EO(12156),
      BO = EO(12220),
      HO = EO(12260),
      QO = EO(12213);
    QO.registerSerializer("schema", BO.Aq), QO.registerSerializer("none", HO.NoneSerializer), yO.Client = kO.Client, yO.MatchMakeError = kO.MatchMakeError, Object.defineProperty(yO, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return LO.ErrorCode
      }
    }), Object.defineProperty(yO, "Protocol", {
      enumerable: !0,
      get: function() {
        return LO.Protocol
      }
    }), yO.Lt = zO.Lt, yO.Auth = nO.Auth, yO.ServerError = dO.ServerError, yO.Aq = BO.Aq, yO.getStateCallbacks = BO.getStateCallbacks, yO.registerSerializer = QO.registerSerializer
  },
  12137: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = OO => null !== OO && "object" === typeof OO && OO.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  12260: (OO, yO) => {
    yO.NoneSerializer = class {
      setState(OO) {}
      getState() {
        return null
      }
      patch(OO) {}
      teardown() {}
      handshake(OO) {}
    }
  },
  12220: (OO, yO, EO) => {
    var kO = EO(12186);
    yO.Aq = class {
      setState(OO, yO) {
        this.Uh.decode(OO, yO)
      }
      getState() {
        return this.state
      }
      patch(OO, yO) {
        return this.Uh.decode(OO, yO)
      }
      teardown() {
        this.Uh.root.clearRefs()
      }
      handshake(OO, yO) {
        this.state ? (kO.Reflection.decode(OO, yO), this.Uh = new kO.Decoder(this.state)) : (this.Uh = kO.Reflection.decode(OO, yO), this.state = this.Uh.state)
      }
    }, yO.getStateCallbacks = function(OO) {
      try {
        return kO.getDecoderStateCallbacks(OO.jU.Uh)
      } catch (yO) {
        return
      }
    }
  },
  12213: (OO, yO) => {
    const EO = {};
    yO.getSerializer = function(OO) {
      const yO = EO[OO];
      if (!yO) throw new Error("missing serializer: " + OO);
      return yO
    }, yO.registerSerializer = function(OO, yO) {
      EO[OO] = yO
    }
  },
  12182: (OO, yO, EO) => {
    var kO = EO(12152),
      LO = EO(12186);
    yO.H3TransportTransport = class {
      constructor(OO) {
        this.events = OO, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const EO = yO.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(yO.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(OO, EO), this.wt.ready.then((OO => {
          console.log("WebTransport ready!", OO), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((OO => {
            this.reader = OO.value.readable.getReader(), this.writer = OO.value.writable.getWriter(), this.sendSeatReservation(yO.room.roomId, yO.sessionId, yO.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((OO => {
            console.error("failed to read incoming stream", OO), console.error("TODO: close the connection")
          }))
        })).catch((OO => {
          console.log("WebTransport not ready!", OO), this._close()
        })), this.wt.closed.then((OO => {
          console.log("WebTransport closed w/ success", OO), this.events.onclose({
            code: OO.closeCode,
            reason: OO.reason
          })
        })).catch((OO => {
          console.log("WebTransport closed w/ error", OO), this.events.onerror(OO), this.events.onclose({
            code: OO.closeCode,
            reason: OO.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(OO) {
        const yO = LO.encode.number(this.lengthPrefixBuffer, OO.length, {
            offset: 0
          }),
          EO = new Uint8Array(yO + OO.length);
        EO.set(this.lengthPrefixBuffer.subarray(0, yO), 0), EO.set(OO, yO), this.writer.write(EO)
      }
      sendUnreliable(OO) {
        const yO = LO.encode.number(this.lengthPrefixBuffer, OO.length, {
            offset: 0
          }),
          EO = new Uint8Array(yO + OO.length);
        EO.set(this.lengthPrefixBuffer.subarray(0, yO), 0), EO.set(OO, yO), this.unreliableWriter.write(EO)
      }
      close(OO, yO) {
        try {
          this.wt.close({
            closeCode: OO,
            reason: yO
          })
        } catch (EO) {
          console.error(EO)
        }
      }
      readIncomingData() {
        return kO.__awaiter(this, void 0, void 0, (function*() {
          let OO;
          for (; this.isOpen;) {
            try {
              OO = yield this.reader.read();
              const yO = OO.value,
                EO = {
                  offset: 0
                };
              do {
                const OO = LO.decode.number(yO, EO);
                this.events.onmessage({
                  data: yO.subarray(EO.offset, EO.offset + OO)
                }), EO.offset += OO
              } while (EO.offset < yO.length)
            } catch (yO) {
              -1 === yO.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", yO);
              break
            }
            if (OO.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return kO.__awaiter(this, void 0, void 0, (function*() {
          let OO;
          for (; this.isOpen;) {
            try {
              OO = yield this.unreliableReader.read();
              const yO = OO.value,
                EO = {
                  offset: 0
                };
              do {
                const OO = LO.decode.number(yO, EO);
                this.events.onmessage({
                  data: yO.subarray(EO.offset, EO.offset + OO)
                }), EO.offset += OO
              } while (EO.offset < yO.length)
            } catch (yO) {
              -1 === yO.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", yO);
              break
            }
            if (OO.done) break
          }
        }))
      }
      sendSeatReservation(OO, yO, EO) {
        const kO = {
            offset: 0
          },
          zO = [];
        LO.encode.string(zO, OO, kO), LO.encode.string(zO, yO, kO), EO && LO.encode.string(zO, EO, kO), this.writer.write(new Uint8Array(zO).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  12195: (OO, yO, EO) => {
    var kO = EO(12203);
    const LO = globalThis.WebSocket || kO;
    yO.WebSocketTransport = class {
      constructor(OO) {
        this.events = OO
      }
      send(OO) {
        this.ws.send(OO)
      }
      sendUnreliable(OO) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(OO, yO) {
        try {
          this.ws = new LO(OO, {
            headers: yO,
            protocols: this.protocols
          })
        } catch (EO) {
          this.ws = new LO(OO, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(OO, yO) {
        this.ws.close(OO, yO)
      }
      get isOpen() {
        return this.ws.readyState === LO.OPEN
      }
    }
  },
  12203: OO => {
    OO.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  12239: (OO, yO, EO) => {
    function kO(OO, yO) {
      yO.headers = OO.headers || {}, yO.statusMessage = OO.statusText, yO.statusCode = OO.status, yO.data = OO.response
    }

    function LO(OO, yO, EO) {
      return new Promise((function(LO, zO) {
        EO = EO || {};
        var nO, dO, BO, HO = new XMLHttpRequest,
          QO = EO.body,
          hO = EO.headers || {};
        for (nO in EO.timeout && (HO.timeout = EO.timeout), HO.ontimeout = HO.onerror = function(OO) {
            OO.timeout = "timeout" == OO.type, zO(OO)
          }, HO.onabort = function(OO) {
            OO.aborted = !0, zO(OO)
          }, HO.open(OO, yO.href || yO), HO.onload = function() {
            for (BO = HO.getAllResponseHeaders().trim().split(/[\r\n]+/), kO(HO, HO); dO = BO.shift();) dO = dO.split(": "), HO.headers[dO.shift().toLowerCase()] = dO.join(": ");
            if ((dO = HO.headers["content-type"]) && ~dO.indexOf("application/json")) try {
              HO.data = JSON.parse(HO.data, EO.reviver)
            } catch (OO) {
              return kO(HO, OO), zO(OO)
            }(HO.status >= 400 ? zO : LO)(HO)
          }, typeof FormData < "u" && QO instanceof FormData || QO && "object" == typeof QO && (hO["content-type"] = "application/json", QO = JSON.stringify(QO)), HO.withCredentials = !!EO.withCredentials, hO) HO.setRequestHeader(nO, hO[nO]);
        HO.send(QO), EO.signal && EO.signal.addEventListener("abort", (function() {
          HO.abort()
        }))
      }))
    }
    EO.r(yO), EO.d(yO, {
      del: () => BO,
      get: () => zO,
      patch: () => dO,
      post: () => nO,
      put: () => HO,
      send: () => LO
    });
    var zO = LO.bind(LO, "GET"),
      nO = LO.bind(LO, "POST"),
      dO = LO.bind(LO, "PATCH"),
      BO = LO.bind(LO, "DELETE"),
      HO = LO.bind(LO, "PUT")
  },
  12228: (OO, yO, EO) => {
    var kO, LO, zO;
    EO.r(yO), EO.d(yO, {
      ALWAYS: () => Py,
      C1: () => cO,
      DECIMAL_FIT: () => Wy,
      DECIMAL_ROUND: () => ry,
      Decoder: () => By,
      Encoder: () => ay,
      FLOAT32_OPTIONS: () => ty,
      NEVER: () => Cy,
      Packr: () => iy,
      RESERVE_START_SPACE: () => Sy,
      RESET_BUFFER_MODE: () => ey,
      REUSE_BUFFER_MODE: () => Ay,
      Unpackr: () => JO,
      addExtension: () => xy,
      clearSource: () => ny,
      decode: () => Vy,
      decodeIter: () => My,
      encode: () => Xy,
      encodeIter: () => OE,
      isNativeAccelerationEnabled: () => NO,
      mapsAsObjects: () => EE,
      pack: () => Yy,
      roundFloat32: () => Ry,
      unpack: () => Qy,
      unpackMultiple: () => hy,
      useRecords: () => yE
    });
    try {
      kO = new TextDecoder
    } catch (kE) {}
    var nO = 0;
    const dO = [];
    var BO, HO, QO, hO, VO, tO = dO,
      gO = 0,
      wO = {},
      bO = 0,
      DO = 0,
      UO = [],
      RO = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class KO {}
    const cO = new KO;
    cO.name = "MessagePack 0xC1";
    var FO, fO, GO, ZO = !1,
      vO = 2;
    try {
      new Function("")
    } catch (kE) {
      vO = 1 / 0
    }
    class JO {
      constructor(OO) {
        OO && (!1 === OO.useRecords && void 0 === OO.mapsAsObjects && (OO.mapsAsObjects = !0), OO.sequential && !1 !== OO.trusted && (OO.trusted = !0, OO.structures || 0 == OO.useRecords || (OO.structures = [], OO.maxSharedStructures || (OO.maxSharedStructures = 0))), OO.structures ? OO.structures.sharedLength = OO.structures.length : OO.getStructures && ((OO.structures = []).uninitialized = !0, OO.structures.sharedLength = 0), OO.int64AsNumber && (OO.int64AsType = "number")), Object.assign(this, OO)
      }
      unpack(OO, yO) {
        if (LO) return zy((() => (ny(), this ? this.unpack(OO, yO) : JO.prototype.unpack.call(RO, OO, yO))));
        OO.buffer || OO.constructor !== ArrayBuffer || (OO = "undefined" !== typeof Buffer ? Buffer.from(OO) : new Uint8Array(OO)), "object" === typeof yO ? (zO = yO.end || OO.length, nO = yO.start || 0) : (nO = 0, zO = yO > -1 ? yO : OO.length), gO = 0, DO = 0, HO = null, tO = dO, QO = null, LO = OO;
        try {
          VO = OO.dataView || (OO.dataView = new DataView(OO.buffer, OO.byteOffset, OO.byteLength))
        } catch (kE) {
          if (LO = null, OO instanceof Uint8Array) throw kE;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (OO && "object" == typeof OO ? OO.constructor.name : typeof OO))
        }
        if (this instanceof JO) {
          if (wO = this, this.structures) return BO = this.structures, pO(yO);
          (!BO || BO.length > 0) && (BO = [])
        } else wO = RO, (!BO || BO.length > 0) && (BO = []);
        return pO(yO)
      }
      unpackMultiple(OO, yO) {
        let EO, kO = 0;
        try {
          ZO = !0;
          let LO = OO.length,
            zO = this ? this.unpack(OO, LO) : Hy.unpack(OO, LO);
          if (!yO) {
            for (EO = [zO]; nO < LO;) kO = nO, EO.push(pO());
            return EO
          }
          if (!1 === yO(zO, kO, nO)) return;
          for (; nO < LO;)
            if (kO = nO, !1 === yO(pO(), kO, nO)) return
        } catch (kE) {
          throw kE.lastPosition = kO, kE.values = EO, kE
        } finally {
          ZO = !1, ny()
        }
      }
      _mergeStructures(OO, yO) {
        fO && (OO = fO.call(this, OO)), OO = OO || [], Object.isFrozen(OO) && (OO = OO.map((OO => OO.slice(0))));
        for (let EO = 0, kO = OO.length; EO < kO; EO++) {
          let yO = OO[EO];
          yO && (yO.isShared = !0, EO >= 32 && (yO.highByte = EO - 32 >> 5))
        }
        OO.sharedLength = OO.length;
        for (let EO in yO || [])
          if (EO >= 0) {
            let kO = OO[EO],
              LO = yO[EO];
            LO && (kO && ((OO.restoreStructures || (OO.restoreStructures = []))[EO] = kO), OO[EO] = LO)
          } return this.structures = OO
      }
      decode(OO, yO) {
        return this.unpack(OO, yO)
      }
    }

    function pO(OO) {
      try {
        if (!wO.trusted && !ZO) {
          let OO = BO.sharedLength || 0;
          OO < BO.length && (BO.length = OO)
        }
        let yO;
        if (wO.randomAccessStructure && LO[nO] < 64 && LO[nO] >= 32 && FO ? (yO = FO(LO, nO, zO, wO), LO = null, OO && OO.lazy || !yO || (yO = yO.toJSON()), nO = zO) : yO = jO(), QO && (nO = QO.postBundlePosition, QO = null), ZO && (BO.restoreStructures = null), nO == zO) BO && BO.restoreStructures && mO(), BO = null, LO = null, hO && (hO = null);
        else {
          if (nO > zO) throw new Error("Unexpected end of MessagePack data");
          if (!ZO) {
            let OO;
            try {
              OO = JSON.stringify(yO, ((OO, yO) => "bigint" === typeof yO ? `${yO}n` : yO)).slice(0, 100)
            } catch (kE) {
              OO = "(JSON view not available " + kE + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + OO)
          }
        }
        return yO
      } catch (kE) {
        throw BO && BO.restoreStructures && mO(), ny(), (kE instanceof RangeError || kE.message.startsWith("Unexpected end of buffer") || nO > zO) && (kE.incomplete = !0), kE
      }
    }

    function mO() {
      for (let OO in BO.restoreStructures) BO[OO] = BO.restoreStructures[OO];
      BO.restoreStructures = null
    }

    function jO() {
      let OO = LO[nO++];
      if (OO < 160) {
        if (OO < 128) {
          if (OO < 64) return OO;
          {
            let yO = BO[63 & OO] || wO.getStructures && lO()[63 & OO];
            return yO ? (yO.read || (yO.read = oO(yO, 63 & OO)), yO.read()) : OO
          }
        }
        if (OO < 144) {
          if (OO -= 128, wO.mapsAsObjects) {
            let yO = {};
            for (let EO = 0; EO < OO; EO++) {
              let OO = SO();
              "__proto__" === OO && (OO = "__proto_"), yO[OO] = jO()
            }
            return yO
          } {
            let yO = new Map;
            for (let EO = 0; EO < OO; EO++) yO.set(jO(), jO());
            return yO
          }
        } {
          OO -= 144;
          let yO = new Array(OO);
          for (let EO = 0; EO < OO; EO++) yO[EO] = jO();
          return wO.freezeData ? Object.freeze(yO) : yO
        }
      }
      if (OO < 192) {
        let yO = OO - 160;
        if (DO >= nO) return HO.slice(nO - bO, (nO += yO) - bO);
        if (0 == DO && zO < 140) {
          let OO = yO < 16 ? PO(yO) : CO(yO);
          if (null != OO) return OO
        }
        return TO(yO)
      } {
        let yO;
        switch (OO) {
          case 192:
            return null;
          case 193:
            return QO ? (yO = jO(), yO > 0 ? QO[1].slice(QO.position1, QO.position1 += yO) : QO[0].slice(QO.position0, QO.position0 -= yO)) : cO;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (yO = LO[nO++], void 0 === yO) throw new Error("Unexpected end of buffer");
            return WO(yO);
          case 197:
            return yO = VO.getUint16(nO), nO += 2, WO(yO);
          case 198:
            return yO = VO.getUint32(nO), nO += 4, WO(yO);
          case 199:
            return AO(LO[nO++]);
          case 200:
            return yO = VO.getUint16(nO), nO += 2, AO(yO);
          case 201:
            return yO = VO.getUint32(nO), nO += 4, AO(yO);
          case 202:
            if (yO = VO.getFloat32(nO), wO.useFloat32 > 2) {
              let OO = dy[(127 & LO[nO]) << 1 | LO[nO + 1] >> 7];
              return nO += 4, (OO * yO + (yO > 0 ? .5 : -.5) | 0) / OO
            }
            return nO += 4, yO;
          case 203:
            return yO = VO.getFloat64(nO), nO += 8, yO;
          case 204:
            return LO[nO++];
          case 205:
            return yO = VO.getUint16(nO), nO += 2, yO;
          case 206:
            return yO = VO.getUint32(nO), nO += 4, yO;
          case 207:
            return "number" === wO.int64AsType ? (yO = 4294967296 * VO.getUint32(nO), yO += VO.getUint32(nO + 4)) : "string" === wO.int64AsType ? yO = VO.getBigUint64(nO).toString() : "auto" === wO.int64AsType ? (yO = VO.getBigUint64(nO), yO <= BigInt(2) << BigInt(52) && (yO = Number(yO))) : yO = VO.getBigUint64(nO), nO += 8, yO;
          case 208:
            return VO.getInt8(nO++);
          case 209:
            return yO = VO.getInt16(nO), nO += 2, yO;
          case 210:
            return yO = VO.getInt32(nO), nO += 4, yO;
          case 211:
            return "number" === wO.int64AsType ? (yO = 4294967296 * VO.getInt32(nO), yO += VO.getUint32(nO + 4)) : "string" === wO.int64AsType ? yO = VO.getBigInt64(nO).toString() : "auto" === wO.int64AsType ? (yO = VO.getBigInt64(nO), yO >= BigInt(-2) << BigInt(52) && yO <= BigInt(2) << BigInt(52) && (yO = Number(yO))) : yO = VO.getBigInt64(nO), nO += 8, yO;
          case 212:
            if (yO = LO[nO++], 114 == yO) return Oy(63 & LO[nO++]);
            {
              let OO = UO[yO];
              if (OO) return OO.read ? (nO++, OO.read(jO())) : OO.noBuffer ? (nO++, OO()) : OO(LO.subarray(nO, ++nO));
              throw new Error("Unknown extension " + yO)
            }
          case 213:
            return yO = LO[nO], 114 == yO ? (nO++, Oy(63 & LO[nO++], LO[nO++])) : AO(2);
          case 214:
            return AO(4);
          case 215:
            return AO(8);
          case 216:
            return AO(16);
          case 217:
            return yO = LO[nO++], DO >= nO ? HO.slice(nO - bO, (nO += yO) - bO) : uO(yO);
          case 218:
            return yO = VO.getUint16(nO), DO >= (nO += 2) ? HO.slice(nO - bO, (nO += yO) - bO) : qO(yO);
          case 219:
            return yO = VO.getUint32(nO), DO >= (nO += 4) ? HO.slice(nO - bO, (nO += yO) - bO) : xO(yO);
          case 220:
            return yO = VO.getUint16(nO), nO += 2, YO(yO);
          case 221:
            return yO = VO.getUint32(nO), nO += 4, YO(yO);
          case 222:
            return yO = VO.getUint16(nO), nO += 2, XO(yO);
          case 223:
            return yO = VO.getUint32(nO), nO += 4, XO(yO);
          default:
            if (OO >= 224) return OO - 256;
            if (void 0 === OO) {
              let OO = new Error("Unexpected end of MessagePack data");
              throw OO.incomplete = !0, OO
            }
            throw new Error("Unknown MessagePack token " + OO)
        }
      }
    }
    const sO = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function oO(OO, yO) {
      function EO() {
        if (EO.count++ > vO) {
          let EO = OO.read = new Function("r", "return function(){return " + (wO.freezeData ? "Object.freeze" : "") + "({" + OO.map((OO => "__proto__" === OO ? "__proto_:r()" : sO.test(OO) ? OO + ":r()" : "[" + JSON.stringify(OO) + "]:r()")).join(",") + "})}")(jO);
          return 0 === OO.highByte && (OO.read = iO(yO, OO.read)), EO()
        }
        let kO = {};
        for (let yO = 0, EO = OO.length; yO < EO; yO++) {
          let EO = OO[yO];
          "__proto__" === EO && (EO = "__proto_"), kO[EO] = jO()
        }
        return wO.freezeData ? Object.freeze(kO) : kO
      }
      return EO.count = 0, 0 === OO.highByte ? iO(yO, EO) : EO
    }
    const iO = (OO, yO) => function() {
      let EO = LO[nO++];
      if (0 === EO) return yO();
      let kO = OO < 32 ? -(OO + (EO << 5)) : OO + (EO << 5),
        zO = BO[kO] || lO()[kO];
      if (!zO) throw new Error("Record id is not defined for " + kO);
      return zO.read || (zO.read = oO(zO, OO)), zO.read()
    };

    function lO() {
      let OO = zy((() => (LO = null, wO.getStructures())));
      return BO = wO._mergeStructures(OO, BO)
    }
    var TO = IO,
      uO = IO,
      qO = IO,
      xO = IO;
    let NO = !1;

    function IO(OO) {
      let yO;
      if (OO < 16 && (yO = PO(OO))) return yO;
      if (OO > 64 && kO) return kO.decode(LO.subarray(nO, nO += OO));
      const EO = nO + OO,
        zO = [];
      for (yO = ""; nO < EO;) {
        const OO = LO[nO++];
        if (0 === (128 & OO)) zO.push(OO);
        else if (192 === (224 & OO)) {
          const yO = 63 & LO[nO++];
          zO.push((31 & OO) << 6 | yO)
        } else if (224 === (240 & OO)) {
          const yO = 63 & LO[nO++],
            EO = 63 & LO[nO++];
          zO.push((31 & OO) << 12 | yO << 6 | EO)
        } else if (240 === (248 & OO)) {
          let yO = (7 & OO) << 18 | (63 & LO[nO++]) << 12 | (63 & LO[nO++]) << 6 | 63 & LO[nO++];
          yO > 65535 && (yO -= 65536, zO.push(yO >>> 10 & 1023 | 55296), yO = 56320 | 1023 & yO), zO.push(yO)
        } else zO.push(OO);
        zO.length >= 4096 && (yO += aO.apply(String, zO), zO.length = 0)
      }
      return zO.length > 0 && (yO += aO.apply(String, zO)), yO
    }

    function YO(OO) {
      let yO = new Array(OO);
      for (let EO = 0; EO < OO; EO++) yO[EO] = jO();
      return wO.freezeData ? Object.freeze(yO) : yO
    }

    function XO(OO) {
      if (wO.mapsAsObjects) {
        let yO = {};
        for (let EO = 0; EO < OO; EO++) {
          let OO = SO();
          "__proto__" === OO && (OO = "__proto_"), yO[OO] = jO()
        }
        return yO
      } {
        let yO = new Map;
        for (let EO = 0; EO < OO; EO++) yO.set(jO(), jO());
        return yO
      }
    }
    var aO = String.fromCharCode;

    function CO(OO) {
      let yO = nO,
        EO = new Array(OO);
      for (let kO = 0; kO < OO; kO++) {
        const OO = LO[nO++];
        if ((128 & OO) > 0) return void(nO = yO);
        EO[kO] = OO
      }
      return aO.apply(String, EO)
    }

    function PO(OO) {
      if (OO < 4) {
        if (OO < 2) {
          if (0 === OO) return "";
          {
            let OO = LO[nO++];
            return (128 & OO) > 1 ? void(nO -= 1) : aO(OO)
          }
        } {
          let yO = LO[nO++],
            EO = LO[nO++];
          if ((128 & yO) > 0 || (128 & EO) > 0) return void(nO -= 2);
          if (OO < 3) return aO(yO, EO);
          let kO = LO[nO++];
          return (128 & kO) > 0 ? void(nO -= 3) : aO(yO, EO, kO)
        }
      } {
        let yO = LO[nO++],
          EO = LO[nO++],
          kO = LO[nO++],
          zO = LO[nO++];
        if ((128 & yO) > 0 || (128 & EO) > 0 || (128 & kO) > 0 || (128 & zO) > 0) return void(nO -= 4);
        if (OO < 6) {
          if (4 === OO) return aO(yO, EO, kO, zO);
          {
            let OO = LO[nO++];
            return (128 & OO) > 0 ? void(nO -= 5) : aO(yO, EO, kO, zO, OO)
          }
        }
        if (OO < 8) {
          let dO = LO[nO++],
            BO = LO[nO++];
          if ((128 & dO) > 0 || (128 & BO) > 0) return void(nO -= 6);
          if (OO < 7) return aO(yO, EO, kO, zO, dO, BO);
          let HO = LO[nO++];
          return (128 & HO) > 0 ? void(nO -= 7) : aO(yO, EO, kO, zO, dO, BO, HO)
        } {
          let dO = LO[nO++],
            BO = LO[nO++],
            HO = LO[nO++],
            QO = LO[nO++];
          if ((128 & dO) > 0 || (128 & BO) > 0 || (128 & HO) > 0 || (128 & QO) > 0) return void(nO -= 8);
          if (OO < 10) {
            if (8 === OO) return aO(yO, EO, kO, zO, dO, BO, HO, QO);
            {
              let OO = LO[nO++];
              return (128 & OO) > 0 ? void(nO -= 9) : aO(yO, EO, kO, zO, dO, BO, HO, QO, OO)
            }
          }
          if (OO < 12) {
            let hO = LO[nO++],
              VO = LO[nO++];
            if ((128 & hO) > 0 || (128 & VO) > 0) return void(nO -= 10);
            if (OO < 11) return aO(yO, EO, kO, zO, dO, BO, HO, QO, hO, VO);
            let tO = LO[nO++];
            return (128 & tO) > 0 ? void(nO -= 11) : aO(yO, EO, kO, zO, dO, BO, HO, QO, hO, VO, tO)
          } {
            let hO = LO[nO++],
              VO = LO[nO++],
              tO = LO[nO++],
              gO = LO[nO++];
            if ((128 & hO) > 0 || (128 & VO) > 0 || (128 & tO) > 0 || (128 & gO) > 0) return void(nO -= 12);
            if (OO < 14) {
              if (12 === OO) return aO(yO, EO, kO, zO, dO, BO, HO, QO, hO, VO, tO, gO);
              {
                let OO = LO[nO++];
                return (128 & OO) > 0 ? void(nO -= 13) : aO(yO, EO, kO, zO, dO, BO, HO, QO, hO, VO, tO, gO, OO)
              }
            } {
              let wO = LO[nO++],
                bO = LO[nO++];
              if ((128 & wO) > 0 || (128 & bO) > 0) return void(nO -= 14);
              if (OO < 15) return aO(yO, EO, kO, zO, dO, BO, HO, QO, hO, VO, tO, gO, wO, bO);
              let DO = LO[nO++];
              return (128 & DO) > 0 ? void(nO -= 15) : aO(yO, EO, kO, zO, dO, BO, HO, QO, hO, VO, tO, gO, wO, bO, DO)
            }
          }
        }
      }
    }

    function rO() {
      let OO, yO = LO[nO++];
      if (yO < 192) OO = yO - 160;
      else switch (yO) {
        case 217:
          OO = LO[nO++];
          break;
        case 218:
          OO = VO.getUint16(nO), nO += 2;
          break;
        case 219:
          OO = VO.getUint32(nO), nO += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return IO(OO)
    }

    function WO(OO) {
      return wO.copyBuffers ? Uint8Array.prototype.slice.call(LO, nO, nO += OO) : LO.subarray(nO, nO += OO)
    }

    function AO(OO) {
      let yO = LO[nO++];
      if (UO[yO]) {
        let EO;
        return UO[yO](LO.subarray(nO, EO = nO += OO), (OO => {
          nO = OO;
          try {
            return jO()
          } finally {
            nO = EO
          }
        }))
      }
      throw new Error("Unknown extension type " + yO)
    }
    var eO = new Array(4096);

    function SO() {
      let OO = LO[nO++];
      if (!(OO >= 160 && OO < 192)) return nO--, MO(jO());
      if (OO -= 160, DO >= nO) return HO.slice(nO - bO, (nO += OO) - bO);
      if (!(0 == DO && zO < 180)) return TO(OO);
      let yO, EO = 4095 & (OO << 5 ^ (OO > 1 ? VO.getUint16(nO) : OO > 0 ? LO[nO] : 0)),
        kO = eO[EO],
        dO = nO,
        BO = nO + OO - 3,
        QO = 0;
      if (kO && kO.bytes == OO) {
        for (; dO < BO;) {
          if (yO = VO.getUint32(dO), yO != kO[QO++]) {
            dO = 1879048192;
            break
          }
          dO += 4
        }
        for (BO += 3; dO < BO;)
          if (yO = LO[dO++], yO != kO[QO++]) {
            dO = 1879048192;
            break
          } if (dO === BO) return nO = dO, kO.string;
        BO -= 3, dO = nO
      }
      for (kO = [], eO[EO] = kO, kO.bytes = OO; dO < BO;) yO = VO.getUint32(dO), kO.push(yO), dO += 4;
      for (BO += 3; dO < BO;) yO = LO[dO++], kO.push(yO);
      let hO = OO < 16 ? PO(OO) : CO(OO);
      return kO.string = null != hO ? hO : TO(OO)
    }

    function MO(OO) {
      if ("string" === typeof OO) return OO;
      if ("number" === typeof OO || "boolean" === typeof OO || "bigint" === typeof OO) return OO.toString();
      if (null == OO) return OO + "";
      if (wO.allowArraysInMapKeys && Array.isArray(OO) && OO.flat().every((OO => ["string", "number", "boolean", "bigint"].includes(typeof OO)))) return OO.flat().toString();
      throw new Error("Invalid property type for record: " + typeof OO)
    }
    const Oy = (OO, yO) => {
      let EO = jO().map(MO),
        kO = OO;
      void 0 !== yO && (OO = OO < 32 ? -((yO << 5) + OO) : (yO << 5) + OO, EO.highByte = yO);
      let LO = BO[OO];
      return LO && (LO.isShared || ZO) && ((BO.restoreStructures || (BO.restoreStructures = []))[OO] = LO), BO[OO] = EO, EO.read = oO(EO, kO), EO.read()
    };
    UO[0] = () => {}, UO[0].noBuffer = !0, UO[66] = OO => {
      let yO = OO.length,
        EO = BigInt(128 & OO[0] ? OO[0] - 256 : OO[0]);
      for (let kO = 1; kO < yO; kO++) EO <<= BigInt(8), EO += BigInt(OO[kO]);
      return EO
    };
    let yy = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    UO[101] = () => {
      let OO = jO();
      return (yy[OO[0]] || Error)(OO[1], {
        cause: OO[2]
      })
    }, UO[105] = OO => {
      if (!1 === wO.structuredClone) throw new Error("Structured clone extension is disabled");
      let yO = VO.getUint32(nO - 4);
      hO || (hO = new Map);
      let EO, kO = LO[nO];
      EO = kO >= 144 && kO < 160 || 220 == kO || 221 == kO ? [] : {};
      let zO = {
        target: EO
      };
      hO.set(yO, zO);
      let dO = jO();
      return zO.used ? Object.assign(EO, dO) : (zO.target = dO, dO)
    }, UO[112] = OO => {
      if (!1 === wO.structuredClone) throw new Error("Structured clone extension is disabled");
      let yO = VO.getUint32(nO - 4),
        EO = hO.get(yO);
      return EO.used = !0, EO.target
    }, UO[115] = () => new Set(jO());
    const Ey = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((OO => OO + "Array"));
    let ky = "object" === typeof globalThis ? globalThis : window;
    UO[116] = OO => {
      let yO = OO[0],
        EO = Ey[yO];
      if (!EO) {
        if (16 === yO) {
          let yO = new ArrayBuffer(OO.length - 1);
          return new Uint8Array(yO).set(OO.subarray(1)), yO
        }
        throw new Error("Could not find typed array for code " + yO)
      }
      return new ky[EO](Uint8Array.prototype.slice.call(OO, 1).buffer)
    }, UO[120] = () => {
      let OO = jO();
      return new RegExp(OO[0], OO[1])
    };
    const Ly = [];

    function zy(OO) {
      GO && GO();
      let yO = zO,
        EO = nO,
        kO = gO,
        dO = bO,
        UO = DO,
        RO = HO,
        KO = tO,
        cO = hO,
        FO = QO,
        fO = new Uint8Array(LO.slice(0, zO)),
        vO = BO,
        JO = BO.slice(0, BO.length),
        pO = wO,
        mO = ZO,
        jO = OO();
      return zO = yO, nO = EO, gO = kO, bO = dO, DO = UO, HO = RO, tO = KO, hO = cO, QO = FO, LO = fO, ZO = mO, (BO = vO).splice(0, BO.length, ...JO), wO = pO, VO = new DataView(LO.buffer, LO.byteOffset, LO.byteLength), jO
    }

    function ny() {
      LO = null, hO = null, BO = null
    }
    UO[98] = OO => {
      let yO = (OO[0] << 24) + (OO[1] << 16) + (OO[2] << 8) + OO[3],
        EO = nO;
      return nO += yO - OO.length, QO = Ly, (QO = [rO(), rO()]).position0 = 0, QO.position1 = 0, QO.postBundlePosition = nO, nO = EO, jO()
    }, UO[255] = OO => 4 == OO.length ? new Date(1e3 * (16777216 * OO[0] + (OO[1] << 16) + (OO[2] << 8) + OO[3])) : 8 == OO.length ? new Date(((OO[0] << 22) + (OO[1] << 14) + (OO[2] << 6) + (OO[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & OO[3]) + 16777216 * OO[4] + (OO[5] << 16) + (OO[6] << 8) + OO[7])) : 12 == OO.length ? new Date(((OO[0] << 24) + (OO[1] << 16) + (OO[2] << 8) + OO[3]) / 1e6 + 1e3 * ((128 & OO[4] ? -281474976710656 : 0) + 1099511627776 * OO[6] + 4294967296 * OO[7] + 16777216 * OO[8] + (OO[9] << 16) + (OO[10] << 8) + OO[11])) : new Date("invalid");
    const dy = new Array(147);
    for (let LE = 0; LE < 256; LE++) dy[LE] = +("1e" + Math.floor(45.15 - .30103 * LE));
    const By = JO;
    var Hy = new JO({
      useRecords: !1
    });
    const Qy = Hy.unpack,
      hy = Hy.unpackMultiple,
      Vy = Hy.unpack,
      ty = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let gy, wy, by, Dy = new Float32Array(1),
      Uy = new Uint8Array(Dy.buffer, 0, 4);

    function Ry(OO) {
      Dy[0] = OO;
      let yO = dy[(127 & Uy[3]) << 1 | Uy[2] >> 7];
      return (yO * OO + (OO > 0 ? .5 : -.5) | 0) / yO
    }
    try {
      gy = new TextEncoder
    } catch (kE) {}
    const Ky = "undefined" !== typeof Buffer,
      cy = Ky ? function(OO) {
        return Buffer.allocUnsafeSlow(OO)
      } : Uint8Array,
      Fy = Ky ? Buffer : Uint8Array,
      fy = Ky ? 4294967296 : 2144337920;
    let Gy, Zy, vy, Jy, py, my = 0,
      jy = null;
    const sy = /[\u0080-\uFFFF]/,
      oy = Symbol("record-id");
    class iy extends JO {
      constructor(OO) {
        let yO, EO, kO, LO;
        super(OO), this.offset = 0;
        let zO = Fy.prototype.utf8Write ? function(OO, yO) {
            return Gy.utf8Write(OO, yO, Gy.byteLength - yO)
          } : !(!gy || !gy.encodeInto) && function(OO, yO) {
            return gy.encodeInto(OO, Gy.subarray(yO)).written
          },
          nO = this;
        OO || (OO = {});
        let dO = OO && OO.sequential,
          BO = OO.structures || OO.saveStructures,
          HO = OO.maxSharedStructures;
        if (null == HO && (HO = BO ? 32 : 0), HO > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        OO.structuredClone && void 0 == OO.moreTypes && (this.moreTypes = !0);
        let QO = OO.maxOwnStructures;
        null == QO && (QO = BO ? 32 : 64), this.structures || 0 == OO.useRecords || (this.structures = []);
        let hO = HO > 32 || QO + HO > 64,
          VO = HO + 64,
          tO = HO + QO + 64;
        if (tO > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let gO = [],
          wO = 0,
          bO = 0;
        this.pack = this.encode = function(OO, zO) {
          if (Gy || (Gy = new cy(8192), vy = Gy.dataView || (Gy.dataView = new DataView(Gy.buffer, 0, 8192)), my = 0), Jy = Gy.length - 10, Jy - my < 2048 ? (Gy = new cy(Gy.length), vy = Gy.dataView || (Gy.dataView = new DataView(Gy.buffer, 0, Gy.length)), Jy = Gy.length - 10, my = 0) : my = my + 7 & 2147483640, yO = my, zO & Sy && (my += 255 & zO), LO = nO.structuredClone ? new Map : null, nO.bundleStrings && "string" !== typeof OO ? (jy = [], jy.size = 1 / 0) : jy = null, kO = nO.structures, kO) {
            kO.uninitialized && (kO = nO._mergeStructures(nO.getStructures()));
            let OO = kO.sharedLength || 0;
            if (OO > HO) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + kO.sharedLength);
            if (!kO.transitions) {
              kO.transitions = Object.create(null);
              for (let yO = 0; yO < OO; yO++) {
                let OO = kO[yO];
                if (!OO) continue;
                let EO, LO = kO.transitions;
                for (let yO = 0, kO = OO.length; yO < kO; yO++) {
                  let kO = OO[yO];
                  EO = LO[kO], EO || (EO = LO[kO] = Object.create(null)), LO = EO
                }
                LO[oy] = yO + 64
              }
              this.lastNamedStructuresLength = OO
            }
            dO || (kO.nextId = OO + 64)
          }
          let BO;
          EO && (EO = !1);
          try {
            nO.randomAccessStructure && OO && OO.constructor && OO.constructor === Object ? JO(OO) : RO(OO);
            let EO = jy;
            if (jy && qy(yO, RO, 0), LO && LO.idsToInsert) {
              let OO = LO.idsToInsert.sort(((OO, yO) => OO.offset > yO.offset ? 1 : -1)),
                kO = OO.length,
                zO = -1;
              for (; EO && kO > 0;) {
                let LO = OO[--kO].offset + yO;
                LO < EO.stringsPosition + yO && -1 === zO && (zO = 0), LO > EO.position + yO ? zO >= 0 && (zO += 6) : (zO >= 0 && (vy.setUint32(EO.position + yO, vy.getUint32(EO.position + yO) + zO), zO = -1), EO = EO.previous, kO++)
              }
              zO >= 0 && EO && vy.setUint32(EO.position + yO, vy.getUint32(EO.position + yO) + zO), my += 6 * OO.length, my > Jy && GO(my), nO.offset = my;
              let dO = function(OO, yO) {
                let EO, kO = 6 * yO.length,
                  LO = OO.length - kO;
                for (; EO = yO.pop();) {
                  let yO = EO.offset,
                    zO = EO.id;
                  OO.copyWithin(yO + kO, yO, LO), kO -= 6;
                  let nO = yO + kO;
                  OO[nO++] = 214, OO[nO++] = 105, OO[nO++] = zO >> 24, OO[nO++] = zO >> 16 & 255, OO[nO++] = zO >> 8 & 255, OO[nO++] = 255 & zO, LO = yO
                }
                return OO
              }(Gy.subarray(yO, my), OO);
              return LO = null, dO
            }
            return nO.offset = my, zO & Ay ? (Gy.start = yO, Gy.end = my, Gy) : Gy.subarray(yO, my)
          } catch (kE) {
            throw BO = kE, kE
          } finally {
            if (kO && (DO(), EO && nO.saveStructures)) {
              let EO = kO.sharedLength || 0,
                LO = Gy.subarray(yO, my),
                dO = Ny(kO, nO);
              if (!BO) return !1 === nO.saveStructures(dO, dO.isCompatible) ? nO.pack(OO, zO) : (nO.lastNamedStructuresLength = EO, Gy.length > 1073741824 && (Gy = null), LO)
            }
            Gy.length > 1073741824 && (Gy = null), zO & ey && (my = yO)
          }
        };
        const DO = () => {
            bO < 10 && bO++;
            let OO = kO.sharedLength || 0;
            if (kO.length > OO && !dO && (kO.length = OO), wO > 1e4) kO.transitions = null, bO = 0, wO = 0, gO.length > 0 && (gO = []);
            else if (gO.length > 0 && !dO) {
              for (let OO = 0, yO = gO.length; OO < yO; OO++) gO[OO][oy] = 0;
              gO = []
            }
          },
          UO = OO => {
            var yO = OO.length;
            yO < 16 ? Gy[my++] = 144 | yO : yO < 65536 ? (Gy[my++] = 220, Gy[my++] = yO >> 8, Gy[my++] = 255 & yO) : (Gy[my++] = 221, vy.setUint32(my, yO), my += 4);
            for (let EO = 0; EO < yO; EO++) RO(OO[EO])
          },
          RO = OO => {
            my > Jy && (Gy = GO(my));
            var EO, kO = typeof OO;
            if ("string" === kO) {
              let kO, LO = OO.length;
              if (jy && LO >= 4 && LO < 4096) {
                if ((jy.size += LO) > 21760) {
                  let OO, EO, kO = (jy[0] ? 3 * jy[0].length + jy[1].length : 0) + 10;
                  my + kO > Jy && (Gy = GO(my + kO)), jy.position ? (EO = jy, Gy[my] = 200, my += 3, Gy[my++] = 98, OO = my - yO, my += 4, qy(yO, RO, 0), vy.setUint16(OO + yO - 3, my - yO - OO)) : (Gy[my++] = 214, Gy[my++] = 98, OO = my - yO, my += 4), jy = ["", ""], jy.previous = EO, jy.size = 0, jy.position = OO
                }
                let EO = sy.test(OO);
                return jy[EO ? 0 : 1] += OO, Gy[my++] = 193, void RO(EO ? -LO : LO)
              }
              kO = LO < 32 ? 1 : LO < 256 ? 2 : LO < 65536 ? 3 : 5;
              let nO = 3 * LO;
              if (my + nO > Jy && (Gy = GO(my + nO)), LO < 64 || !zO) {
                let yO, zO, nO, dO = my + kO;
                for (yO = 0; yO < LO; yO++) zO = OO.charCodeAt(yO), zO < 128 ? Gy[dO++] = zO : zO < 2048 ? (Gy[dO++] = zO >> 6 | 192, Gy[dO++] = 63 & zO | 128) : 55296 === (64512 & zO) && 56320 === (64512 & (nO = OO.charCodeAt(yO + 1))) ? (zO = 65536 + ((1023 & zO) << 10) + (1023 & nO), yO++, Gy[dO++] = zO >> 18 | 240, Gy[dO++] = zO >> 12 & 63 | 128, Gy[dO++] = zO >> 6 & 63 | 128, Gy[dO++] = 63 & zO | 128) : (Gy[dO++] = zO >> 12 | 224, Gy[dO++] = zO >> 6 & 63 | 128, Gy[dO++] = 63 & zO | 128);
                EO = dO - my - kO
              } else EO = zO(OO, my + kO);
              EO < 32 ? Gy[my++] = 160 | EO : EO < 256 ? (kO < 2 && Gy.copyWithin(my + 2, my + 1, my + 1 + EO), Gy[my++] = 217, Gy[my++] = EO) : EO < 65536 ? (kO < 3 && Gy.copyWithin(my + 3, my + 2, my + 2 + EO), Gy[my++] = 218, Gy[my++] = EO >> 8, Gy[my++] = 255 & EO) : (kO < 5 && Gy.copyWithin(my + 5, my + 3, my + 3 + EO), Gy[my++] = 219, vy.setUint32(my, EO), my += 4), my += EO
            } else if ("number" === kO)
              if (OO >>> 0 === OO) OO < 32 || OO < 128 && !1 === this.useRecords || OO < 64 && !this.randomAccessStructure ? Gy[my++] = OO : OO < 256 ? (Gy[my++] = 204, Gy[my++] = OO) : OO < 65536 ? (Gy[my++] = 205, Gy[my++] = OO >> 8, Gy[my++] = 255 & OO) : (Gy[my++] = 206, vy.setUint32(my, OO), my += 4);
              else if ((OO | 0) === OO) OO >= -32 ? Gy[my++] = 256 + OO : OO >= -128 ? (Gy[my++] = 208, Gy[my++] = OO + 256) : OO >= -32768 ? (Gy[my++] = 209, vy.setInt16(my, OO), my += 2) : (Gy[my++] = 210, vy.setInt32(my, OO), my += 4);
            else {
              let yO;
              if ((yO = this.useFloat32) > 0 && OO < 4294967296 && OO >= -2147483648) {
                let EO;
                if (Gy[my++] = 202, vy.setFloat32(my, OO), yO < 4 || ((EO = OO * dy[(127 & Gy[my]) << 1 | Gy[my + 1] >> 7]) | 0) === EO) return void(my += 4);
                my--
              }
              Gy[my++] = 203, vy.setFloat64(my, OO), my += 8
            } else if ("object" === kO || "function" === kO)
              if (OO) {
                if (LO) {
                  let EO = LO.get(OO);
                  if (EO) {
                    if (!EO.id) {
                      let OO = LO.idsToInsert || (LO.idsToInsert = []);
                      EO.id = OO.push(EO)
                    }
                    return Gy[my++] = 214, Gy[my++] = 112, vy.setUint32(my, EO.id), void(my += 4)
                  }
                  LO.set(OO, {
                    offset: my - yO
                  })
                }
                let zO = OO.constructor;
                if (zO === Object) fO(OO);
                else if (zO === Array) UO(OO);
                else if (zO === Map)
                  if (this.mapAsEmptyObject) Gy[my++] = 128;
                  else {
                    (EO = OO.size) < 16 ? Gy[my++] = 128 | EO : EO < 65536 ? (Gy[my++] = 222, Gy[my++] = EO >> 8, Gy[my++] = 255 & EO) : (Gy[my++] = 223, vy.setUint32(my, EO), my += 4);
                    for (let [yO, EO] of OO) RO(yO), RO(EO)
                  }
                else {
                  for (let yO = 0, EO = wy.length; yO < EO; yO++) {
                    if (OO instanceof by[yO]) {
                      let EO = wy[yO];
                      if (EO.write) {
                        EO.type && (Gy[my++] = 212, Gy[my++] = EO.type, Gy[my++] = 0);
                        let yO = EO.write.call(this, OO);
                        return void(yO === OO ? Array.isArray(OO) ? UO(OO) : fO(OO) : RO(yO))
                      }
                      let kO, LO = Gy,
                        zO = vy,
                        nO = my;
                      Gy = null;
                      try {
                        kO = EO.pack.call(this, OO, (OO => (Gy = LO, LO = null, my += OO, my > Jy && GO(my), {
                          target: Gy,
                          targetView: vy,
                          position: my - OO
                        })), RO)
                      } finally {
                        LO && (Gy = LO, vy = zO, my = nO, Jy = Gy.length - 10)
                      }
                      return void(kO && (kO.length + my > Jy && GO(kO.length + my), my = uy(kO, Gy, my, EO.type)))
                    }
                  }
                  if (Array.isArray(OO)) UO(OO);
                  else {
                    if (OO.toJSON) {
                      const yO = OO.toJSON();
                      if (yO !== OO) return RO(yO)
                    }
                    if ("function" === kO) return RO(this.writeFunction && this.writeFunction(OO));
                    fO(OO)
                  }
                }
              } else Gy[my++] = 192;
            else if ("boolean" === kO) Gy[my++] = OO ? 195 : 194;
            else if ("bigint" === kO) {
              if (OO < BigInt(1) << BigInt(63) && OO >= -(BigInt(1) << BigInt(63))) Gy[my++] = 211, vy.setBigInt64(my, OO);
              else if (OO < BigInt(1) << BigInt(64) && OO > 0) Gy[my++] = 207, vy.setBigUint64(my, OO);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return RO(OO.toString());
                  if (this.useBigIntExtension && OO < BigInt(2) ** BigInt(1023) && OO > -(BigInt(2) ** BigInt(1023))) {
                    Gy[my++] = 199, my++, Gy[my++] = 66;
                    let yO, EO = [];
                    do {
                      let kO = OO & BigInt(255);
                      yO = (kO & BigInt(128)) === (OO < BigInt(0) ? BigInt(128) : BigInt(0)), EO.push(kO), OO >>= BigInt(8)
                    } while (OO !== BigInt(0) && OO !== BigInt(-1) || !yO);
                    Gy[my - 2] = EO.length;
                    for (let OO = EO.length; OO > 0;) Gy[my++] = Number(EO[--OO]);
                    return
                  }
                  throw new RangeError(OO + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                Gy[my++] = 203, vy.setFloat64(my, Number(OO))
              }
              my += 8
            } else {
              if ("undefined" !== kO) throw new Error("Unknown type: " + kO);
              this.encodeUndefinedAsNil ? Gy[my++] = 192 : (Gy[my++] = 212, Gy[my++] = 0, Gy[my++] = 0)
            }
          },
          KO = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? OO => {
            let yO;
            if (this.skipValues) {
              yO = [];
              for (let EO in OO) "function" === typeof OO.hasOwnProperty && !OO.hasOwnProperty(EO) || this.skipValues.includes(OO[EO]) || yO.push(EO)
            } else yO = Object.keys(OO);
            let EO, kO = yO.length;
            if (kO < 16 ? Gy[my++] = 128 | kO : kO < 65536 ? (Gy[my++] = 222, Gy[my++] = kO >> 8, Gy[my++] = 255 & kO) : (Gy[my++] = 223, vy.setUint32(my, kO), my += 4), this.coercibleKeyAsNumber)
              for (let LO = 0; LO < kO; LO++) {
                EO = yO[LO];
                let kO = Number(EO);
                RO(isNaN(kO) ? EO : kO), RO(OO[EO])
              } else
                for (let LO = 0; LO < kO; LO++) RO(EO = yO[LO]), RO(OO[EO])
          } : OO => {
            Gy[my++] = 222;
            let EO = my - yO;
            my += 2;
            let kO = 0;
            for (let yO in OO)("function" !== typeof OO.hasOwnProperty || OO.hasOwnProperty(yO)) && (RO(yO), RO(OO[yO]), kO++);
            if (kO > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            Gy[EO++ + yO] = kO >> 8, Gy[EO + yO] = 255 & kO
          },
          cO = !1 === this.useRecords ? KO : OO.progressiveRecords && !hO ? OO => {
            let EO, LO, zO = kO.transitions || (kO.transitions = Object.create(null)),
              nO = my++ - yO;
            for (let dO in OO)
              if ("function" !== typeof OO.hasOwnProperty || OO.hasOwnProperty(dO)) {
                if (EO = zO[dO], EO) zO = EO;
                else {
                  let BO = Object.keys(OO),
                    HO = zO;
                  zO = kO.transitions;
                  let QO = 0;
                  for (let OO = 0, yO = BO.length; OO < yO; OO++) {
                    let yO = BO[OO];
                    EO = zO[yO], EO || (EO = zO[yO] = Object.create(null), QO++), zO = EO
                  }
                  nO + yO + 1 == my ? (my--, ZO(zO, BO, QO)) : vO(zO, BO, nO, QO), LO = !0, zO = HO[dO]
                }
                RO(OO[dO])
              } if (!LO) {
              let EO = zO[oy];
              EO ? Gy[nO + yO] = EO : vO(zO, Object.keys(OO), nO, 0)
            }
          } : OO => {
            let yO, EO = kO.transitions || (kO.transitions = Object.create(null)),
              LO = 0;
            for (let kO in OO)("function" !== typeof OO.hasOwnProperty || OO.hasOwnProperty(kO)) && (yO = EO[kO], yO || (yO = EO[kO] = Object.create(null), LO++), EO = yO);
            let zO = EO[oy];
            zO ? zO >= 96 && hO ? (Gy[my++] = 96 + (31 & (zO -= 96)), Gy[my++] = zO >> 5) : Gy[my++] = zO : ZO(EO, EO.__keys__ || Object.keys(OO), LO);
            for (let kO in OO)("function" !== typeof OO.hasOwnProperty || OO.hasOwnProperty(kO)) && RO(OO[kO])
          },
          FO = "function" == typeof this.useRecords && this.useRecords,
          fO = FO ? OO => {
            FO(OO) ? cO(OO) : KO(OO)
          } : cO,
          GO = OO => {
            let EO;
            if (OO > 16777216) {
              if (OO - yO > fy) throw new Error("Packed buffer would be larger than maximum buffer size");
              EO = Math.min(fy, 4096 * Math.round(Math.max((OO - yO) * (OO > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else EO = 1 + (Math.max(OO - yO << 2, Gy.length - 1) >> 12) << 12;
            let kO = new cy(EO);
            return vy = kO.dataView || (kO.dataView = new DataView(kO.buffer, 0, EO)), OO = Math.min(OO, Gy.length), Gy.copy ? Gy.copy(kO, 0, yO, OO) : kO.set(Gy.slice(yO, OO)), my -= yO, yO = 0, Jy = kO.length - 10, Gy = kO
          },
          ZO = (OO, yO, LO) => {
            let zO = kO.nextId;
            zO || (zO = 64), zO < VO && this.shouldShareStructure && !this.shouldShareStructure(yO) ? (zO = kO.nextOwnId, zO < tO || (zO = VO), kO.nextOwnId = zO + 1) : (zO >= tO && (zO = VO), kO.nextId = zO + 1);
            let nO = yO.highByte = zO >= 96 && hO ? zO - 96 >> 5 : -1;
            OO[oy] = zO, OO.__keys__ = yO, kO[zO - 64] = yO, zO < VO ? (yO.isShared = !0, kO.sharedLength = zO - 63, EO = !0, nO >= 0 ? (Gy[my++] = 96 + (31 & zO), Gy[my++] = nO) : Gy[my++] = zO) : (nO >= 0 ? (Gy[my++] = 213, Gy[my++] = 114, Gy[my++] = 96 + (31 & zO), Gy[my++] = nO) : (Gy[my++] = 212, Gy[my++] = 114, Gy[my++] = zO), LO && (wO += bO * LO), gO.length >= QO && (gO.shift()[oy] = 0), gO.push(OO), RO(yO))
          },
          vO = (OO, EO, kO, LO) => {
            let zO = Gy,
              nO = my,
              dO = Jy,
              BO = yO;
            Gy = Zy, my = 0, yO = 0, Gy || (Zy = Gy = new cy(8192)), Jy = Gy.length - 10, ZO(OO, EO, LO), Zy = Gy;
            let HO = my;
            if (Gy = zO, my = nO, Jy = dO, yO = BO, HO > 1) {
              let OO = my + HO - 1;
              OO > Jy && GO(OO);
              let EO = kO + yO;
              Gy.copyWithin(EO + HO, EO + 1, my), Gy.set(Zy.slice(0, HO), EO), my = OO
            } else Gy[kO + yO] = Zy[0]
          },
          JO = OO => {
            let LO = py(OO, Gy, yO, my, kO, GO, ((OO, yO, kO) => {
              if (kO) return EO = !0;
              my = yO;
              let LO = Gy;
              return RO(OO), DO(), LO !== Gy ? {
                position: my,
                targetView: vy,
                target: Gy
              } : my
            }), this);
            if (0 === LO) return fO(OO);
            my = LO
          }
      }
      useBuffer(OO) {
        Gy = OO, vy = Gy.dataView || (Gy.dataView = new DataView(Gy.buffer, Gy.byteOffset, Gy.byteLength)), my = 0
      }
      set position(OO) {
        my = OO
      }
      get position() {
        return my
      }
      set buffer(OO) {
        Gy = OO
      }
      get buffer() {
        return Gy
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function ly(OO, yO, EO, kO) {
      let LO = OO.byteLength;
      if (LO + 1 < 256) {
        var {
          target: zO,
          position: nO
        } = EO(4 + LO);
        zO[nO++] = 199, zO[nO++] = LO + 1
      } else if (LO + 1 < 65536) {
        var {
          target: zO,
          position: nO
        } = EO(5 + LO);
        zO[nO++] = 200, zO[nO++] = LO + 1 >> 8, zO[nO++] = LO + 1 & 255
      } else {
        var {
          target: zO,
          position: nO,
          targetView: dO
        } = EO(7 + LO);
        zO[nO++] = 201, dO.setUint32(nO, LO + 1), nO += 4
      }
      zO[nO++] = 116, zO[nO++] = yO, OO.buffer || (OO = new Uint8Array(OO)), zO.set(new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength), nO)
    }

    function Ty(OO, yO) {
      let EO = OO.byteLength;
      var kO, LO;
      if (EO < 256) {
        var {
          target: kO,
          position: LO
        } = yO(EO + 2);
        kO[LO++] = 196, kO[LO++] = EO
      } else if (EO < 65536) {
        var {
          target: kO,
          position: LO
        } = yO(EO + 3);
        kO[LO++] = 197, kO[LO++] = EO >> 8, kO[LO++] = 255 & EO
      } else {
        var {
          target: kO,
          position: LO,
          targetView: zO
        } = yO(EO + 5);
        kO[LO++] = 198, zO.setUint32(LO, EO), LO += 4
      }
      kO.set(OO, LO)
    }

    function uy(OO, yO, EO, kO) {
      let LO = OO.length;
      switch (LO) {
        case 1:
          yO[EO++] = 212;
          break;
        case 2:
          yO[EO++] = 213;
          break;
        case 4:
          yO[EO++] = 214;
          break;
        case 8:
          yO[EO++] = 215;
          break;
        case 16:
          yO[EO++] = 216;
          break;
        default:
          LO < 256 ? (yO[EO++] = 199, yO[EO++] = LO) : LO < 65536 ? (yO[EO++] = 200, yO[EO++] = LO >> 8, yO[EO++] = 255 & LO) : (yO[EO++] = 201, yO[EO++] = LO >> 24, yO[EO++] = LO >> 16 & 255, yO[EO++] = LO >> 8 & 255, yO[EO++] = 255 & LO)
      }
      return yO[EO++] = kO, yO.set(OO, EO), EO += LO
    }

    function qy(OO, yO, EO) {
      if (jy.length > 0) {
        vy.setUint32(jy.position + OO, my + EO - jy.position - OO), jy.stringsPosition = my - OO;
        let kO = jy;
        jy = null, yO(kO[0]), yO(kO[1])
      }
    }

    function xy(OO) {
      if (OO.Class) {
        if (!OO.pack && !OO.write) throw new Error("Extension has no pack or write function");
        if (OO.pack && !OO.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        by.unshift(OO.Class), wy.unshift(OO)
      }! function(OO) {
        OO.unpack ? UO[OO.type] = OO.unpack : UO[OO.type] = OO
      }(OO)
    }

    function Ny(OO, yO) {
      return OO.isCompatible = OO => {
        let EO = !OO || (yO.lastNamedStructuresLength || 0) === OO.length;
        return EO || yO._mergeStructures(OO), EO
      }, OO
    }
    by = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, KO], wy = [{
      pack(OO, yO, EO) {
        let kO = OO.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === OO.getMilliseconds()) && kO >= 0 && kO < 4294967296) {
          let {
            target: OO,
            targetView: EO,
            position: LO
          } = yO(6);
          OO[LO++] = 214, OO[LO++] = 255, EO.setUint32(LO, kO)
        } else if (kO > 0 && kO < 4294967296) {
          let {
            target: EO,
            targetView: LO,
            position: zO
          } = yO(10);
          EO[zO++] = 215, EO[zO++] = 255, LO.setUint32(zO, 4e6 * OO.getMilliseconds() + (kO / 1e3 / 4294967296 | 0)), LO.setUint32(zO + 4, kO)
        } else if (isNaN(kO)) {
          if (this.onInvalidDate) return yO(0), EO(this.onInvalidDate());
          let {
            target: OO,
            targetView: kO,
            position: LO
          } = yO(3);
          OO[LO++] = 212, OO[LO++] = 255, OO[LO++] = 255
        } else {
          let {
            target: EO,
            targetView: LO,
            position: zO
          } = yO(15);
          EO[zO++] = 199, EO[zO++] = 12, EO[zO++] = 255, LO.setUint32(zO, 1e6 * OO.getMilliseconds()), LO.setBigInt64(zO + 4, BigInt(Math.floor(kO)))
        }
      }
    }, {
      pack(OO, yO, EO) {
        if (this.setAsEmptyObject) return yO(0), EO({});
        let kO = Array.from(OO),
          {
            target: LO,
            position: zO
          } = yO(this.moreTypes ? 3 : 0);
        this.moreTypes && (LO[zO++] = 212, LO[zO++] = 115, LO[zO++] = 0), EO(kO)
      }
    }, {
      pack(OO, yO, EO) {
        let {
          target: kO,
          position: LO
        } = yO(this.moreTypes ? 3 : 0);
        this.moreTypes && (kO[LO++] = 212, kO[LO++] = 101, kO[LO++] = 0), EO([OO.name, OO.message, OO.cause])
      }
    }, {
      pack(OO, yO, EO) {
        let {
          target: kO,
          position: LO
        } = yO(this.moreTypes ? 3 : 0);
        this.moreTypes && (kO[LO++] = 212, kO[LO++] = 120, kO[LO++] = 0), EO([OO.source, OO.flags])
      }
    }, {
      pack(OO, yO) {
        this.moreTypes ? ly(OO, 16, yO) : Ty(Ky ? Buffer.from(OO) : new Uint8Array(OO), yO)
      }
    }, {
      pack(OO, yO) {
        let EO = OO.constructor;
        EO !== Fy && this.moreTypes ? ly(OO, Ey.indexOf(EO.name), yO) : Ty(OO, yO)
      }
    }, {
      pack(OO, yO) {
        let {
          target: EO,
          position: kO
        } = yO(1);
        EO[kO] = 193
      }
    }];
    let Iy = new iy({
      useRecords: !1
    });
    const Yy = Iy.pack,
      Xy = Iy.pack,
      ay = iy,
      {
        NEVER: Cy,
        ALWAYS: Py,
        DECIMAL_ROUND: ry,
        DECIMAL_FIT: Wy
      } = ty,
      Ay = 512,
      ey = 1024,
      Sy = 2048;
    const My = function(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!OO || "object" !== typeof OO) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const EO = new JO(yO);
        let kO;
        const LO = OO => {
          let yO;
          kO && (OO = Buffer.concat([kO, OO]), kO = void 0);
          try {
            yO = EO.unpackMultiple(OO)
          } catch (LO) {
            if (!LO.incomplete) throw LO;
            kO = OO.slice(LO.lastPosition), yO = LO.values
          }
          return yO
        };
        return "function" === typeof OO[Symbol.iterator] ? function*() {
          for (const yO of OO) yield* LO(yO)
        }() : "function" === typeof OO[Symbol.asyncIterator] ? async function*() {
          for await (const yO of OO) yield* LO(yO)
        }(): void 0
      },
      OE = function(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (OO && "object" === typeof OO) {
          if ("function" === typeof OO[Symbol.iterator]) return function*(OO, yO) {
            const EO = new iy(yO);
            for (const kO of OO) yield EO.pack(kO)
          }(OO, yO);
          if ("function" === typeof OO.then || "function" === typeof OO[Symbol.asyncIterator]) return async function*(OO, yO) {
            const EO = new iy(yO);
            for await (const kO of OO) yield EO.pack(kO)
          }(OO, yO);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      yE = !1,
      EE = !0
  },
  12186: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      $changes: () => wO,
      $childType: () => bO,
      $decoder: () => QO,
      $deleteByIndex: () => tO,
      $encoder: () => HO,
      $filter: () => hO,
      $getByIndex: () => VO,
      $numFields: () => vO,
      $refId: () => dO,
      $track: () => BO,
      $values: () => cO,
      ArraySchema: () => Ek,
      Callbacks: () => kL,
      ChangeTree: () => mE,
      CollectionSchema: () => zk,
      Decoder: () => Wk,
      Encoder: () => ak,
      FieldBuilder: () => Bk,
      MapSchema: () => Lk,
      Metadata: () => ry,
      OPERATION: () => LO,
      Reflection: () => Mk,
      ReflectionField: () => ek,
      ReflectionType: () => Sk,
      Root: () => jk,
      Schema: () => pk,
      SetSchema: () => nk,
      StateCallbackStrategy: () => EL,
      StateView: () => uk,
      StreamSchema: () => dk,
      TypeContext: () => Ny,
      createPool: () => zL,
      decode: () => Ry,
      decodeKeyValueOperation: () => AE,
      decodeSchemaOperation: () => WE,
      defineCustomTypes: () => fy,
      defineTypes: () => Zk,
      deprecated: () => fk,
      dumpChanges: () => Jk,
      encode: () => yy,
      encodeArray: () => qE,
      encodeIndexedEntry: () => TE,
      encodeKeyValueOperation: () => uE,
      encodeMapEntry: () => lE,
      encodeSchemaOperation: () => iE,
      dV: () => wk,
      fullStateOnly: () => Rk,
      getDecoderStateCallbacks: () => OL,
      getEncodeDescriptor: () => OE,
      getRawChangesCallback: () => yL,
      isBuilder: () => Hk,
      patchOnly: () => Uk,
      registerType: () => Fy,
      schema: () => vk,
      t: () => tk,
      type: () => Kk,
      unreliable: () => Dk,
      view: () => bk
    });
    const kO = 255;
    var LO;

    function zO(OO) {
      Object.defineProperty(OO, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(OO) {
      OO[OO.ADD = 128] = "ADD", OO[OO.REPLACE = 0] = "REPLACE", OO[OO.DELETE = 64] = "DELETE", OO[OO.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", OO[OO.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", OO[OO.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", OO[OO.CLEAR = 10] = "CLEAR", OO[OO.REVERSE = 15] = "REVERSE", OO[OO.MOVE = 32] = "MOVE", OO[OO.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", OO[OO.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(LO || (LO = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const nO = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const OO = "colyseus.symbolRegistry",
        yO = nO[OO] || (nO[OO] = Object.create(null));
      Symbol.for = function(OO) {
        return yO[OO] || (yO[OO] = Symbol(OO))
      }, Symbol.keyFor = function(OO) {
        for (const EO in yO)
          if (yO[EO] === OO) return EO
      }
    }
    const dO = Symbol.for("$refId"),
      BO = "~track",
      HO = "~encoder",
      QO = "~decoder",
      hO = "~filter",
      VO = "~getByIndex",
      tO = "~deleteByIndex",
      gO = "~resyncPrune",
      wO = Symbol.for("$changes"),
      bO = Symbol.for("$childType"),
      DO = Symbol.for("$proxyTarget"),
      UO = "~onEncodeEnd",
      RO = "~reset",
      KO = "~onDecodeEnd",
      cO = Symbol.for("$values"),
      FO = "~builder",
      fO = "~descriptors",
      GO = "~__encodeDescriptor",
      ZO = "~encoders",
      vO = "~__numFields",
      JO = "~__refTypeFieldIndexes",
      pO = "~__viewFieldIndexes",
      mO = "$__fieldIndexesByViewTag",
      jO = "~__unreliableFieldIndexes",
      sO = "~__patchOnlyFieldIndexes",
      oO = "~__fullSyncSkipIndexes",
      iO = "~__fullStateOnlyFieldIndexes",
      lO = "~__streamFieldIndexes",
      TO = "~__streamPriorities";
    let uO;
    try {
      uO = new TextEncoder
    } catch (nL) {}
    const qO = new ArrayBuffer(8),
      xO = new Int32Array(qO),
      NO = new Float32Array(qO),
      IO = new Float64Array(qO),
      YO = new BigInt64Array(qO),
      XO = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(OO, yO) {
        for (var EO = 0, kO = 0, LO = 0, zO = OO.length; LO < zO; LO++)(EO = OO.charCodeAt(LO)) < 128 ? kO += 1 : EO < 2048 ? kO += 2 : EO < 55296 || EO >= 57344 ? kO += 3 : (LO++, kO += 4);
        return kO
      };

    function aO(OO, yO, EO) {
      for (var kO = 0, LO = 0, zO = yO.length; LO < zO; LO++)(kO = yO.charCodeAt(LO)) < 128 ? OO[EO.offset++] = kO : kO < 2048 ? (OO[EO.offset] = 192 | kO >> 6, OO[EO.offset + 1] = 128 | 63 & kO, EO.offset += 2) : kO < 55296 || kO >= 57344 ? (OO[EO.offset] = 224 | kO >> 12, OO[EO.offset + 1] = 128 | kO >> 6 & 63, OO[EO.offset + 2] = 128 | 63 & kO, EO.offset += 3) : (LO++, kO = 65536 + ((1023 & kO) << 10 | 1023 & yO.charCodeAt(LO)), OO[EO.offset] = 240 | kO >> 18, OO[EO.offset + 1] = 128 | kO >> 12 & 63, OO[EO.offset + 2] = 128 | kO >> 6 & 63, OO[EO.offset + 3] = 128 | 63 & kO, EO.offset += 4)
    }

    function CO(OO, yO, EO) {
      OO[EO.offset++] = 255 & yO
    }

    function PO(OO, yO, EO) {
      OO[EO.offset++] = 255 & yO, OO[EO.offset++] = yO >> 8 & 255
    }

    function rO(OO, yO, EO) {
      OO[EO.offset++] = 255 & yO, OO[EO.offset++] = yO >> 8 & 255
    }

    function WO(OO, yO, EO) {
      OO[EO.offset++] = 255 & yO, OO[EO.offset++] = yO >> 8 & 255, OO[EO.offset++] = yO >> 16 & 255, OO[EO.offset++] = yO >> 24 & 255
    }

    function AO(OO, yO, EO) {
      const kO = yO >> 24,
        LO = yO >> 16,
        zO = yO >> 8,
        nO = yO;
      OO[EO.offset++] = 255 & nO, OO[EO.offset++] = 255 & zO, OO[EO.offset++] = 255 & LO, OO[EO.offset++] = 255 & kO
    }

    function eO(OO, yO, EO) {
      const kO = Math.floor(yO / Math.pow(2, 32));
      AO(OO, yO >>> 0, EO), AO(OO, kO, EO)
    }

    function SO(OO, yO, EO) {
      const kO = yO / Math.pow(2, 32) | 0;
      AO(OO, yO >>> 0, EO), AO(OO, kO, EO)
    }

    function MO(OO, yO, EO) {
      NO[0] = yO, WO(OO, xO[0], EO)
    }

    function Oy(OO, yO, EO) {
      IO[0] = yO, WO(OO, xO[0], EO), WO(OO, xO[1], EO)
    }
    const yy = {
        int8: CO,
        uint8: function(OO, yO, EO) {
          OO[EO.offset++] = 255 & yO
        },
        int16: PO,
        uint16: rO,
        int32: WO,
        uint32: AO,
        int64: eO,
        uint64: SO,
        bigint64: function(OO, yO, EO) {
          YO[0] = BigInt.asIntN(64, yO), WO(OO, xO[0], EO), WO(OO, xO[1], EO)
        },
        biguint64: function(OO, yO, EO) {
          YO[0] = BigInt.asIntN(64, yO), WO(OO, xO[0], EO), WO(OO, xO[1], EO)
        },
        float32: MO,
        float64: Oy,
        boolean: function(OO, yO, EO) {
          OO[EO.offset++] = yO ? 1 : 0
        },
        string: function(OO, yO, EO) {
          yO || (yO = "");
          let kO = XO(yO, "utf8"),
            LO = 0;
          if (kO < 32) OO[EO.offset++] = 160 | kO, LO = 1;
          else if (kO < 256) OO[EO.offset++] = 217, OO[EO.offset++] = kO, LO = 2;
          else if (kO < 65536) OO[EO.offset++] = 218, rO(OO, kO, EO), LO = 3;
          else {
            if (!(kO < 4294967296)) throw new Error("String too long");
            OO[EO.offset++] = 219, AO(OO, kO, EO), LO = 5
          }
          return aO(OO, yO, EO), LO + kO
        },
        number: function OO(yO, EO, kO) {
          return isNaN(EO) ? OO(yO, 0, kO) : isFinite(EO) ? EO !== (0 | EO) ? Math.abs(EO) <= 34028235e31 && (NO[0] = EO, Math.abs(Math.abs(NO[0]) - Math.abs(EO)) < 1e-4) ? (yO[kO.offset++] = 202, MO(yO, EO, kO), 5) : (yO[kO.offset++] = 203, Oy(yO, EO, kO), 9) : EO >= 0 ? EO < 128 ? (yO[kO.offset++] = 255 & EO, 1) : EO < 256 ? (yO[kO.offset++] = 204, yO[kO.offset++] = 255 & EO, 2) : EO < 65536 ? (yO[kO.offset++] = 205, rO(yO, EO, kO), 3) : EO < 4294967296 ? (yO[kO.offset++] = 206, AO(yO, EO, kO), 5) : (yO[kO.offset++] = 207, SO(yO, EO, kO), 9) : EO >= -32 ? (yO[kO.offset++] = 224 | EO + 32, 1) : EO >= -128 ? (yO[kO.offset++] = 208, CO(yO, EO, kO), 2) : EO >= -32768 ? (yO[kO.offset++] = 209, PO(yO, EO, kO), 3) : EO >= -2147483648 ? (yO[kO.offset++] = 210, WO(yO, EO, kO), 5) : (yO[kO.offset++] = 211, eO(yO, EO, kO), 9) : OO(yO, EO > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, kO)
        },
        utf8Write: aO,
        utf8Length: XO
      },
      Ey = new ArrayBuffer(8),
      ky = new Int32Array(Ey),
      Ly = new Float32Array(Ey),
      zy = new Float64Array(Ey),
      ny = new BigUint64Array(Ey),
      dy = new BigInt64Array(Ey);

    function By(OO, yO, EO) {
      EO > OO.length - yO.offset && (EO = OO.length - yO.offset);
      for (var kO = "", LO = 0, zO = yO.offset, nO = yO.offset + EO; zO < nO; zO++) {
        var dO = OO[zO];
        if (0 !== (128 & dO))
          if (192 !== (224 & dO))
            if (224 !== (240 & dO)) {
              if (240 !== (248 & dO)) {
                console.error("decode.utf8Read(): Invalid byte " + dO + " at offset " + zO + ". Skip to end of string: " + (yO.offset + EO));
                break
              }(LO = (7 & dO) << 18 | (63 & OO[++zO]) << 12 | (63 & OO[++zO]) << 6 | 63 & OO[++zO]) >= 65536 ? (LO -= 65536, kO += String.fromCharCode(55296 + (LO >>> 10), 56320 + (1023 & LO))) : kO += String.fromCharCode(LO)
            } else kO += String.fromCharCode((15 & dO) << 12 | (63 & OO[++zO]) << 6 | 63 & OO[++zO]);
        else kO += String.fromCharCode((31 & dO) << 6 | 63 & OO[++zO]);
        else kO += String.fromCharCode(dO)
      }
      return yO.offset += EO, kO
    }

    function Hy(OO, yO) {
      return Qy(OO, yO) << 24 >> 24
    }

    function Qy(OO, yO) {
      return OO[yO.offset++]
    }

    function hy(OO, yO) {
      return Vy(OO, yO) << 16 >> 16
    }

    function Vy(OO, yO) {
      return OO[yO.offset++] | OO[yO.offset++] << 8
    }

    function ty(OO, yO) {
      return OO[yO.offset++] | OO[yO.offset++] << 8 | OO[yO.offset++] << 16 | OO[yO.offset++] << 24
    }

    function gy(OO, yO) {
      return ty(OO, yO) >>> 0
    }

    function wy(OO, yO) {
      return ky[0] = ty(OO, yO), Ly[0]
    }

    function by(OO, yO) {
      return ky[0] = ty(OO, yO), ky[1] = ty(OO, yO), zy[0]
    }

    function Dy(OO, yO) {
      const EO = gy(OO, yO);
      return ty(OO, yO) * Math.pow(2, 32) + EO
    }

    function Uy(OO, yO) {
      const EO = gy(OO, yO);
      return gy(OO, yO) * Math.pow(2, 32) + EO
    }
    const Ry = {
        utf8Read: By,
        int8: Hy,
        uint8: Qy,
        int16: hy,
        uint16: Vy,
        int32: ty,
        uint32: gy,
        float32: wy,
        float64: by,
        int64: Dy,
        uint64: Uy,
        bigint64: function(OO, yO) {
          return ky[0] = ty(OO, yO), ky[1] = ty(OO, yO), dy[0]
        },
        biguint64: function(OO, yO) {
          return ky[0] = ty(OO, yO), ky[1] = ty(OO, yO), ny[0]
        },
        boolean: function(OO, yO) {
          return Qy(OO, yO) > 0
        },
        string: function(OO, yO) {
          const EO = OO[yO.offset++];
          let kO;
          return EO < 192 ? kO = 31 & EO : 217 === EO ? kO = Qy(OO, yO) : 218 === EO ? kO = Vy(OO, yO) : 219 === EO && (kO = gy(OO, yO)), By(OO, yO, kO)
        },
        number: function(OO, yO) {
          const EO = OO[yO.offset++];
          return EO < 128 ? EO : 202 === EO ? wy(OO, yO) : 203 === EO ? by(OO, yO) : 204 === EO ? Qy(OO, yO) : 205 === EO ? Vy(OO, yO) : 206 === EO ? gy(OO, yO) : 207 === EO ? Uy(OO, yO) : 208 === EO ? Hy(OO, yO) : 209 === EO ? hy(OO, yO) : 210 === EO ? ty(OO, yO) : 211 === EO ? Dy(OO, yO) : EO > 223 ? -1 * (255 - EO + 1) : void 0
        },
        stringCheck: function(OO, yO) {
          const EO = OO[yO.offset];
          return EO < 192 && EO > 160 || 217 === EO || 218 === EO || 219 === EO
        }
      },
      Ky = {},
      cy = new Map;

    function Fy(OO, yO) {
      yO.constructor && (Object.prototype.hasOwnProperty.call(yO, "constructor") && null == yO.constructor[Symbol.metadata] && zO(yO.constructor), cy.set(yO.constructor, OO), Ky[OO] = yO), yO.encode && (yy[OO] = yO.encode), yO.decode && (Ry[OO] = yO.decode)
    }

    function fy(OO) {
      for (const yO in OO) Fy(yO, OO[yO]);
      return OO => Kk(OO)
    }
    const Gy = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function Zy() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function vy(OO) {
      return OO._stream ??= Zy()
    }

    function Jy(OO, yO, EO) {
      0 === yO.activeViews.size && vy(OO).broadcastPending.add(EO)
    }

    function py(OO, yO, EO, kO) {
      const zO = OO._stream;
      if (void 0 === zO) return !0;
      let nO = !1;
      return zO.broadcastPending.delete(kO) ? nO = !0 : zO.sentBroadcast.delete(kO) && zO.broadcastDeletes.add(kO), yO.forEachActiveView((OO => {
        const yO = zO.pendingByView.get(OO.id);
        if (yO?.has(kO)) return yO.delete(kO), void(nO = !0);
        const dO = zO.sentByView.get(OO.id);
        if (dO?.has(kO)) {
          dO.delete(kO);
          let yO = OO.changes.get(EO);
          void 0 === yO && (yO = new Map, OO.changes.set(EO, yO)), yO.set(kO, LO.DELETE)
        }
      })), nO
    }

    function my(OO, yO) {
      const EO = OO._stream?.pendingByView;
      if (void 0 === EO) return !1;
      for (const [kO, LO] of EO)
        if (LO.size > 0 && void 0 !== yO.activeViews.get(kO)?.deref()) return !0;
      return !1
    }

    function jy(OO) {
      const yO = OO._stream;
      return void 0 !== yO && (yO.broadcastPending.size > 0 || yO.broadcastDeletes.size > 0)
    }

    function sy(OO, yO, EO) {
      const kO = vy(OO);
      let LO = kO.pendingByView.get(yO);
      void 0 === LO && (LO = new Set, kO.pendingByView.set(yO, LO)), LO.add(EO)
    }

    function oy(OO, yO) {
      const EO = OO._stream;
      void 0 !== EO && (EO.pendingByView.delete(yO), EO.sentByView.delete(yO), EO.priorityByView?.delete(yO))
    }
    const iy = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function ly(OO) {
      if (null == OO || "object" !== typeof OO) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: yO,
        max: EO
      } = OO;
      if ("number" !== typeof yO || "number" !== typeof EO || !(EO > yO) || !Number.isFinite(yO) || !Number.isFinite(EO)) throw new Error(`t.quantized(): require finite min < max (got min=${yO}, max=${EO}).`);
      const kO = OO.bits ?? 16;
      if (8 !== kO && 16 !== kO && 32 !== kO) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${kO}).`);
      const LO = OO.mode ?? "clamp";
      if ("clamp" !== LO && "wrap" !== LO) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(LO)}).`);
      const zO = "wrap" === LO,
        nO = Math.pow(2, kO);
      return {
        min: yO,
        max: EO,
        bits: kO,
        wrap: zO,
        wire: iy[kO],
        range: EO - yO,
        span: zO ? nO : yO === -EO ? nO - 2 : nO - 1
      }
    }

    function Ty(OO) {
      return null !== OO && "object" === typeof OO && void 0 !== OO.quantized
    }

    function uy(OO, yO) {
      if (OO.wrap) {
        if (!Number.isFinite(yO)) return 0;
        const EO = OO.range;
        let kO = (yO - OO.min) % EO;
        kO < 0 && (kO += EO);
        const LO = OO.span;
        return Math.floor(kO / EO * LO + .5) % LO
      }
      if (yO !== yO) return 0;
      const EO = yO < OO.min ? OO.min : yO > OO.max ? OO.max : yO;
      return Math.floor((EO - OO.min) / OO.range * OO.span + .5)
    }

    function qy(OO, yO) {
      return OO.min + yO / OO.span * OO.range
    }

    function xy(OO) {
      const yO = yy[OO.wire];
      return (EO, kO, LO) => yO(EO, uy(OO, kO), LO)
    }
    class Ny {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(OO) {
        const yO = Object.getPrototypeOf(OO);
        if (yO !== pk) {
          let EO = Ny.inheritedTypes.get(yO);
          EO || (EO = new Set, Ny.inheritedTypes.set(yO, EO)), EO.add(OO)
        }
      }
      static cache(OO) {
        let yO = Ny.cachedContexts.get(OO);
        return yO || (yO = new Ny(OO), Ny.cachedContexts.set(OO, yO)), yO
      }
      constructor(OO) {
        OO && this.discoverTypes(OO)
      }
      has(OO) {
        return this.schemas.has(OO)
      }
      get(OO) {
        return this.types[OO]
      }
      add(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(OO) && (this.types[yO] = OO, null == OO[Symbol.metadata] && ry.initialize(OO), this.schemas.set(OO, yO), !0)
      }
      getTypeId(OO) {
        return this.schemas.get(OO)
      }
      discoverTypes(OO) {
        if (!this.add(OO)) return;
        Ny.inheritedTypes.get(OO)?.forEach((OO => {
          this.discoverTypes(OO)
        }));
        let yO = OO;
        for (;
          (yO = Object.getPrototypeOf(yO)) && yO !== pk && yO !== Function.prototype;) this.discoverTypes(yO);
        const EO = OO[Symbol.metadata];
        (EO[pO] || EO[lO]) && (this.hasFilters = !0);
        for (const kO in EO) {
          const OO = EO[kO].type;
          if ("string" !== typeof OO && !Ty(OO))
            if ("function" === typeof OO) this.discoverTypes(OO);
            else {
              const yO = Object.values(OO)[0];
              if ("string" === typeof yO) continue;
              this.discoverTypes(yO)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function Iy(OO) {
      const yO = Xy(OO);
      return yO ? {
        complexTypeKlass: Ky[yO],
        childType: OO[yO]
      } : {
        complexTypeKlass: !1,
        childType: OO
      }
    }

    function Yy(OO, yO) {
      const EO = ay(OO),
        kO = Xy(EO),
        LO = kO && Xy(EO[kO]);
      if (LO) throw new Error(`${yO?`${yO}: `:""}@colyseus/schema: nested collections are not supported ("${kO}" of "${LO}"). Collections can only hold primitive types or Schema classes, wrap the inner ${LO} in a Schema class.`);
      return EO
    }

    function Xy(OO) {
      return "object" === typeof OO && null !== OO ? Object.keys(OO).find((OO => void 0 !== Ky[OO])) : void 0
    }

    function ay(OO) {
      if ("object" !== typeof OO || null === OO) return OO;
      if (Array.isArray(OO)) return {
        array: ay(OO[0])
      };
      const yO = function(OO) {
        const yO = Object.keys(OO),
          EO = yO.filter((OO => /\d+/.test(OO)));
        if (EO.length > 0 && EO.length === yO.length / 2 && OO[OO[EO[0]]] == EO[0]) return "number";
        if (yO.length > 0 && yO.every((yO => OO[yO] === yO))) return "string"
      }(OO);
      if (yO) return yO;
      if (Ty(OO)) return "string" === typeof OO.quantized.wire ? OO : {
        quantized: ly(OO.quantized)
      };
      if (void 0 !== OO.type) return ay(OO.type);
      const EO = Xy(OO);
      return EO && (OO[EO] = ay(OO[EO])), OO
    }
    const Cy = [JO, jO, sO, oO, iO, lO, ZO];

    function Py(OO, yO, EO) {
      OO[yO] || Object.defineProperty(OO, yO, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), OO[yO].push(EO)
    }
    const ry = {
        addField(OO, yO, EO, kO, LO) {
          if (yO >= 63) throw new Error(`Can't define field '${EO}'.\nSchema instances may only have up to 63 fields.`);
          OO[yO] = Object.assign(OO[yO] || {}, {
            type: kO,
            index: yO,
            name: EO
          }), Object.defineProperty(OO, fO, {
            value: OO[fO] || {},
            enumerable: !1,
            configurable: !0
          }), OO[fO][EO] = LO || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(OO, vO, {
            value: yO,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(OO, EO, {
            value: yO,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof OO[yO].type || Ty(OO[yO].type) || (void 0 === OO[JO] && Object.defineProperty(OO, JO, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), OO[JO].push(yO));
          const zO = OO[yO].type;
          if (zO && "object" === typeof zO && void 0 !== zO.stream) {
            if (void 0 !== zO.array) throw new Error(Gy);
            OO[yO].stream = !0, OO[lO] || Object.defineProperty(OO, lO, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), OO[lO].includes(yO) || OO[lO].push(yO);
            const LO = kO?.priority;
            "function" === typeof LO && ry.setStreamPriority(OO, EO, LO)
          }
        },
        setTag(OO, yO, EO) {
          const kO = OO[yO];
          if (OO[kO].tag = EO, OO[pO] || (Object.defineProperty(OO, pO, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(OO, mO, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), OO[pO].push(kO), EO < 0) OO[mO][EO] || (OO[mO][EO] = []), OO[mO][EO].push(kO);
          else
            for (let LO = EO; LO > 0; LO &= LO - 1) {
              const yO = LO & -LO;
              OO[mO][yO] || (OO[mO][yO] = []), OO[mO][yO].push(kO)
            }
        },
        setUnreliable(OO, yO) {
          const EO = OO[yO];
          if ("string" !== typeof OO[EO].type) throw new Error(`@unreliable cannot be applied to ref-type field "${yO}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          OO[EO].unreliable = !0, OO[jO] || Object.defineProperty(OO, jO, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), OO[jO].push(EO)
        },
        setPatchOnly(OO, yO) {
          const EO = OO[yO];
          if (OO[EO].fullStateOnly) throw new Error(`field "${yO}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          OO[EO].patchOnly = !0, Py(OO, sO, EO), Py(OO, oO, EO)
        },
        setDeprecated(OO, yO) {
          const EO = OO[yO];
          OO[EO].deprecated = !0, Py(OO, oO, EO), Object.defineProperty(OO, EO, {
            value: OO[EO],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(OO, yO) {
          const EO = OO[yO];
          if (OO[EO].patchOnly) throw new Error(`field "${yO}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          OO[EO].fullStateOnly = !0, Py(OO, iO, EO)
        },
        setStream(OO, yO) {
          const EO = OO[yO];
          OO[EO].stream = !0, OO[lO] || Object.defineProperty(OO, lO, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), OO[lO].push(EO)
        },
        setStreamPriority(OO, yO, EO) {
          const kO = OO[yO];
          OO[TO] || Object.defineProperty(OO, TO, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), OO[TO][kO] = EO
        },
        getStreamPriority: (OO, yO) => OO?.[TO]?.[yO],
        defineField(OO, yO, EO, kO, LO) {
          const zO = Yy(LO, `${OO.name}.${kO}`),
            {
              complexTypeKlass: nO,
              childType: dO
            } = Iy(zO);
          ry.addField(yO, EO, kO, zO, Fk(kO, EO, dO, nO)), yO[fO][kO] && Object.defineProperty(OO.prototype, kO, yO[fO][kO]), ("string" === typeof zO || Ty(zO)) && (yO[ZO] || Object.defineProperty(yO, ZO, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), yO[ZO][EO] = "string" === typeof zO ? yy[zO] : xy(zO.quantized))
        },
        setFields(OO, yO) {
          const EO = OO.prototype.constructor;
          Ny.register(EO);
          const kO = Object.getPrototypeOf(EO),
            LO = kO && kO[Symbol.metadata],
            zO = ry.initialize(EO);
          EO[BO] || (EO[BO] = pk[BO]), EO[HO] || (EO[HO] = pk[HO]), EO[QO] || (EO[QO] = pk[QO]), EO.prototype.toJSON || (EO.prototype.toJSON = pk.prototype.toJSON);
          let nO = zO[vO] ?? (LO && LO[vO]) ?? -1;
          nO++, zO[ZO] || Object.defineProperty(zO, ZO, {
            value: LO?.[ZO] ? [...LO[ZO]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const dO in yO) {
            if (void 0 !== zO[dO]) throw new Error(`@colyseus/schema: Duplicate '${dO}' definition on '${EO.name||"(anonymous)"}'.`);
            ry.defineField(EO, zO, nO, dO, yO[dO]), nO++
          }
          return OO
        },
        isDeprecated: (OO, yO) => !0 === OO[yO].deprecated,
        initialize(OO) {
          const yO = Object.getPrototypeOf(OO),
            EO = yO[Symbol.metadata];
          let kO = OO[Symbol.metadata] ?? Object.create(null);
          if (yO !== pk && kO === EO && (kO = Object.create(null), EO)) {
            Object.setPrototypeOf(kO, EO), Object.defineProperty(kO, vO, {
              value: EO[vO],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== EO[pO] && (Object.defineProperty(kO, pO, {
              value: [...EO[pO]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(kO, mO, {
              value: {
                ...EO[mO]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const OO of Cy) {
              const yO = EO[OO];
              void 0 !== yO && Object.defineProperty(kO, OO, {
                value: [...yO],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(kO, fO, {
              value: {
                ...EO[fO]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(OO, Symbol.metadata, {
            value: kO,
            writable: !1,
            configurable: !0
          }), kO
        },
        isValidInstance: OO => OO.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(OO.constructor[Symbol.metadata], vO),
        getFields(OO) {
          const yO = OO[Symbol.metadata],
            EO = {};
          for (let kO = 0; kO <= yO[vO]; kO++) EO[yO[kO].name] = yO[kO].type;
          return EO
        },
        hasViewTagAtIndex: (OO, yO) => OO?.[pO]?.includes(yO),
        hasUnreliableAtIndex: (OO, yO) => OO?.[jO]?.includes(yO),
        hasPatchOnlyAtIndex: (OO, yO) => OO?.[sO]?.includes(yO),
        hasFullStateOnlyAtIndex: (OO, yO) => OO?.[iO]?.includes(yO),
        hasStreamAtIndex: (OO, yO) => OO?.[lO]?.includes(yO)
      },
      Wy = (OO, yO, EO) => OO(yO, EO);
    class Ay {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(OO) {
        this.ops = new Uint8Array(Math.max(OO + 1, 1))
      }
      record(OO, yO) {
        const EO = this.ops[OO];
        0 === EO ? this.ops[OO] = yO : (EO === LO.DELETE || EO === LO.ADD && yO === LO.DELETE_AND_ADD) && (this.ops[OO] = LO.DELETE_AND_ADD), OO < 32 ? this.dirtyLow |= 1 << OO : this.dirtyHigh |= 1 << OO - 32
      }
      recordDelete(OO, yO) {
        this.ops[OO] = yO, OO < 32 ? this.dirtyLow |= 1 << OO : this.dirtyHigh |= 1 << OO - 32
      }
      recordRaw(OO, yO) {
        this.record(OO, yO)
      }
      operationAt(OO) {
        const yO = this.ops[OO];
        return 0 === yO ? void 0 : yO
      }
      setOperationAt(OO, yO) {
        this.ops[OO] = yO
      }
      forEach(OO) {
        this.forEachWithCtx(OO, Wy)
      }
      forEachWithCtx(OO, yO) {
        let EO = this.dirtyLow,
          kO = this.dirtyHigh;
        const LO = this.ops;
        for (; 0 !== EO;) {
          const kO = EO & -EO,
            zO = 31 - Math.clz32(kO);
          EO ^= kO, yO(OO, zO, LO[zO])
        }
        for (; 0 !== kO;) {
          const EO = kO & -kO,
            zO = 31 - Math.clz32(EO) + 32;
          kO ^= EO, yO(OO, zO, LO[zO])
        }
      }
      size() {
        return Sy(this.dirtyLow) + Sy(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class ey {
      Rm = new Map;
      pureOps = [];
      record(OO, yO) {
        const EO = this.Rm.get(OO);
        void 0 === EO ? this.Rm.set(OO, yO) : (EO === LO.DELETE || EO === LO.ADD && yO === LO.DELETE_AND_ADD) && this.Rm.set(OO, LO.DELETE_AND_ADD)
      }
      recordDelete(OO, yO) {
        this.Rm.set(OO, yO)
      }
      recordRaw(OO, yO) {
        this.Rm.set(OO, yO)
      }
      recordPure(OO) {
        this.pureOps.push([this.Rm.size, OO])
      }
      operationAt(OO) {
        return this.Rm.get(OO)
      }
      setOperationAt(OO, yO) {
        this.Rm.has(OO) && this.Rm.set(OO, yO)
      }
      forEach(OO) {
        this.forEachWithCtx(OO, Wy)
      }
      forEachWithCtx(OO, yO) {
        const EO = this.pureOps;
        if (EO.length > 0) {
          let kO = 0,
            LO = 0;
          for (const [zO, nO] of this.Rm) {
            for (; kO < EO.length && EO[kO][0] <= LO;) {
              const LO = EO[kO++][1];
              yO(OO, -LO, LO)
            }
            yO(OO, zO, nO), LO++
          }
          for (; kO < EO.length;) {
            const LO = EO[kO++][1];
            yO(OO, -LO, LO)
          }
        } else
          for (const [kO, LO] of this.Rm) yO(OO, kO, LO)
      }
      size() {
        return this.Rm.size + this.pureOps.length
      }
      has() {
        return this.Rm.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.Rm.clear(), this.pureOps.length = 0
      }
      shift(OO) {
        const yO = new Map;
        for (const [EO, kO] of this.Rm) yO.set(EO + OO, kO);
        this.Rm = yO
      }
    }

    function Sy(OO) {
      return 16843009 * ((OO = (858993459 & (OO -= OO >>> 1 & 1431655765)) + (OO >>> 2 & 858993459)) + (OO >>> 4) & 252645135) >>> 24
    }

    function My(OO) {
      if (void 0 === OO) return 0;
      let yO = 0;
      for (let EO = 0, kO = OO.length; EO < kO; EO++) {
        const kO = OO[EO];
        kO < 32 && (yO |= 1 << kO)
      }
      return yO
    }

    function OE(OO) {
      const yO = OO.constructor;
      if (Object.prototype.hasOwnProperty.call(yO, GO)) return yO[GO];
      const EO = yO[Symbol.metadata],
        kO = ry.isValidInstance(OO),
        LO = (EO?.[pO]?.length ?? 0) > 0,
        zO = function(OO) {
          const yO = [],
            EO = [],
            kO = [],
            LO = [],
            zO = OO?.[vO];
          if (void 0 === zO) return {
            names: yO,
            types: EO,
            tags: kO,
            encoders: LO
          };
          const nO = OO[ZO];
          for (let dO = 0; dO <= zO; dO++) {
            const zO = OO[dO];
            void 0 !== zO ? (yO[dO] = zO.name, EO[dO] = zO.type, kO[dO] = zO.tag, LO[dO] = nO?.[dO]) : (yO[dO] = void 0, EO[dO] = void 0, kO[dO] = void 0, LO[dO] = void 0)
          }
          return {
            names: yO,
            types: EO,
            tags: kO,
            encoders: LO
          }
        }(EO),
        nO = kO && !LO ? void 0 : yO[hO],
        dO = {
          encoder: yO[HO],
          filter: nO,
          metadata: EO,
          isSchema: kO,
          filterBitmask: kO ? My(EO?.[pO]) : 0,
          hasAnyFullStateOnly: (EO?.[iO]?.length ?? 0) > 0,
          hasAnyUnreliable: (EO?.[jO]?.length ?? 0) > 0,
          hasAnyStream: (EO?.[lO]?.length ?? 0) > 0,
          hasAnyView: LO,
          fullStateOnlyBitmask: My(EO?.[iO]),
          unreliableBitmask: My(EO?.[jO]),
          streamBitmask: My(EO?.[lO]),
          names: zO.names,
          types: zO.types,
          tags: zO.tags,
          encoders: zO.encoders
        };
      return Object.defineProperty(yO, GO, {
        value: dO,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), dO
    }

    function yE(OO, yO) {
      if (void 0 !== OO.parentRef && yO(OO.parentRef, OO._parentIndex)) return !0;
      for (let EO = OO.extraParents; void 0 !== EO; EO = EO.next)
        if (yO(EO.ref, EO.index)) return !0;
      return !1
    }
    const EE = (OO, yO) => {
        OO.isFieldUnreliable(yO) ? OO.ensureUnreliableRecorder().record(yO, LO.ADD) : OO.record(yO, LO.ADD)
      },
      kE = (OO, yO) => OO(yO);

    function LE(OO, yO, EO) {
      const kO = OO.refTarget;
      if (void 0 !== kO[bO]) {
        if (OO.isPatchOnly) return;
        if (Array.isArray(kO.items)) {
          const OO = kO.items;
          for (let kO = 0, LO = OO.length; kO < LO; kO++) void 0 !== OO[kO] && EO(yO, kO)
        } else if (void 0 !== kO.journal)
          for (const [OO, LO] of kO.journal.keyByIndex) kO.$items.has(LO) && EO(yO, OO);
        else if (void 0 !== kO.$items)
          for (const OO of kO.$items.keys()) EO(yO, OO)
      } else {
        const LO = OO.metadata;
        if (!LO) return;
        const zO = LO[vO] ?? -1,
          nO = LO[oO],
          dO = OO.encDescriptor.names;
        for (let OO = 0; OO <= zO; OO++) {
          const LO = dO[OO];
          if (void 0 === LO) continue;
          if (nO && nO.includes(OO)) continue;
          const zO = kO[LO];
          void 0 !== zO && null !== zO && EO(yO, OO)
        }
      }
    }

    function zE(OO, yO, EO, kO) {
      ! function(OO, yO, EO) {
        if (!yO) return;
        const kO = yO[wO],
          LO = !kO._isSchema;
        let zO;
        LO ? (yO = kO.parent, EO = kO.parentIndex, zO = yO?.[wO].metadata) : zO = kO.metadata;
        const nO = (zO?.[sO]?.includes(EO) ? GE : 0) | (zO?.[iO]?.includes(EO) ? ZE : 0),
          dO = kO.flags & pE | nO,
          BO = OO.flags;
        OO.flags = BO | dO;
        dO & ~BO & ZE && (OO.reset(), OO.unreliableRecorder?.reset());
        const HO = OO.root?.types;
        if (!HO?.hasFilters) return;
        const QO = zO?.[pO]?.includes(EO) ?? !1,
          hO = zO?.[lO]?.includes(EO) ?? !1,
          VO = kO.isFiltered || QO || hO;
        if (OO.isFiltered = VO, hO && !LO) {
          OO.isStreamCollection = !0;
          const yO = vy(OO.ref);
          if (void 0 === yO.priority) {
            const OO = ry.getStreamPriority(zO, EO);
            void 0 !== OO && (yO.priority = OO)
          }
          OO.root?.registerStream(OO.ref)
        }
        if (VO) {
          const yO = dE(OO);
          OO.isVisibilitySharedWithParent = kO.isFiltered && yO && !hO && (!QO || LO && zO[EO].tag !== gk)
        }
      }(OO, yO, EO), OO.isFullStateOnly || (OO.has() && OO.root?.enqueueChangeTree(OO), OO.unreliableRecorder?.has() && OO.root?.enqueueUnreliable(OO), OO.has() || OO.unreliableRecorder?.has() || OO.root?.enqueueChangeTree(OO))
    }

    function nE(OO) {
      const yO = OO.pendingFilterRefresh;
      for (let EO = 0; EO < yO.length; EO++) {
        const OO = yO[EO];
        0 !== (OO.flags & JE) && BE(OO)
      }
      yO.length = 0
    }

    function dE(OO) {
      return OO._isSchema || "string" !== typeof OO.refTarget[bO]
    }

    function BE(OO) {
      OO.flags &= ~JE;
      const yO = OO.root;
      if (void 0 === yO || void 0 === OO.parentRef) return;
      const EO = dE(OO);
      let kO = tE(OO, OO.parentRef, OO._parentIndex, EO);
      for (let zO = OO.extraParents; void 0 !== zO && kO !== VE; zO = zO.next) kO |= tE(OO, zO.ref, zO.index, EO);
      if (0 === kO) return;
      OO.isVisibilitySharedWithParent = 0 !== (kO & hE);
      const LO = 0 === (kO & QE);
      LO !== OO.isFiltered && (OO.isFiltered = LO, LO || OO.isFullStateOnly || (OO.forEachLiveWithCtx(OO, EE), OO.has() && yO.enqueueChangeTree(OO), OO.unreliableRecorder?.has() && yO.enqueueUnreliable(OO)), OO.forEachChildWithCtx(OO, gE))
    }
    const HE = 1,
      QE = 2,
      hE = 4,
      VE = HE | QE | hE;

    function tE(OO, yO, EO, kO) {
      const LO = yO[wO];
      if (LO.root !== OO.root || ! function(OO, yO, EO) {
          const kO = yO.refTarget;
          if (yO.isArray) {
            const yO = kO.items,
              LO = yO[EO];
            if (void 0 !== LO && LO[wO] === OO) return !0;
            for (let EO = 0, kO = yO.length; EO < kO; EO++) {
              const kO = yO[EO];
              if (void 0 !== kO && kO[wO] === OO) return !0
            }
            return !1
          }
          const LO = yO.getValue(EO);
          return void 0 !== LO && LO[wO] === OO
        }(OO, LO, EO)) return 0;
      LO.flags & JE && BE(LO);
      let zO = HE;
      if (LO._isSchema) {
        void 0 !== LO.encDescriptor.tags[EO] || LO.isFieldStream(EO) || (LO.isFiltered ? kO && (zO |= hE) : zO |= QE)
      } else if (LO.isFiltered) {
        if (kO && !LO.isStreamCollection) {
          const OO = LO.parent?.[wO];
          (OO?._isSchema ? OO.encDescriptor.tags[LO.parentIndex] : void 0) !== gk && (zO |= hE)
        }
      } else zO |= QE;
      return zO
    }
    const gE = (OO, yO, EO) => {
      BE(yO)
    };

    function wE(OO, yO, EO, kO) {
      if (OO.addParent(yO, kO), !EO) return;
      const LO = EO.add(OO);
      EO !== OO.root && (OO.root = EO, zE(OO, yO, kO));
      const zO = yO?.[wO];
      if (void 0 !== zO && void 0 !== zO.subscribedViews && void 0 !== yO[bO] && function(OO, yO, EO, kO) {
          const LO = OO.subscribedViews;
          if (void 0 === LO) return;
          const zO = OO.isStreamCollection,
            nO = zO ? OO.ref : void 0,
            dO = zO ? void 0 : EO[wO];
          for (let BO = 0, HO = LO.length; BO < HO; BO++) {
            let OO = LO[BO];
            for (; 0 !== OO;) {
              const EO = OO & -OO;
              OO ^= EO;
              const HO = 32 * BO + (31 - Math.clz32(EO)),
                QO = kO.activeViews.get(HO),
                hO = QO?.deref();
              void 0 !== hO ? zO ? sy(nO, HO, yO) : void 0 !== dO && hO.markVisible(dO) : LO[BO] &= ~EO
            }
          }
        }(zO, kO, OO.ref, EO), LO) {
        let yO = RE[KE];
        void 0 === yO && (yO = {
          parentRef: void 0,
          root: void 0
        }, RE[KE] = yO), yO.parentRef = OO.ref, yO.root = EO, KE++, DE(OO, yO, cE), KE--
      }
    }

    function bE(OO, yO, EO) {
      OO(yO, EO)
    }

    function DE(OO, yO, EO) {
      const kO = OO.refTarget;
      if (kO[bO]) {
        if ("string" !== typeof kO[bO]) {
          const OO = kO.items;
          if (void 0 !== OO)
            for (let kO = 0, LO = OO.length; kO < LO; kO++) {
              const LO = OO[kO];
              LO && EO(yO, LO[wO], kO)
            } else {
              const OO = kO.$items,
                LO = kO._collectionIndexes;
              for (const kO of OO.keys()) {
                const zO = OO.get(kO);
                zO && EO(yO, zO[wO], LO?.[kO] ?? kO)
              }
            }
        }
      } else {
        const LO = OO.metadata,
          zO = LO?.[JO];
        if (!zO) return;
        const nO = OO.encDescriptor.names;
        for (let OO = 0, dO = zO.length; OO < dO; OO++) {
          const LO = zO[OO],
            dO = kO[nO[LO]];
          dO && EO(yO, dO[wO], LO)
        }
      }
    }

    function UE(OO, yO, EO) {
      yO.root !== OO ? yO.setRoot(OO) : OO.add(yO)
    }
    const RE = [];
    let KE = 0;

    function cE(OO, yO, EO) {
      if (yO.root === OO.root) return OO.root.add(yO), void OO.root.moveNextToParent(yO);
      yO.setParent(OO.parentRef, OO.root, EO)
    }

    function FE(OO, yO, EO) {
      const kO = (3 & EO) << 3;
      return EO < 4 ? OO >>> kO & 255 : yO >>> kO & 255
    }
    const fE = (OO, yO, EO) => OO(yO, EO);
    const GE = 16,
      ZE = 32,
      vE = 128,
      JE = 256,
      pE = GE | ZE;
    class mE {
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
      set isFiltered(OO) {
        this.flags = OO ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(OO) {
        this.flags = OO ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(OO) {
        this.flags = OO ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(OO) {
        this.flags = OO ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & GE)
      }
      set isPatchOnly(OO) {
        this.flags = OO ? this.flags | GE : this.flags & ~GE
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & ZE)
      }
      set isFullStateOnly(OO) {
        this.flags = OO ? this.flags | ZE : this.flags & ~ZE
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(OO) {
        this.flags = OO ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & vE)
      }
      set needsRestage(OO) {
        this.flags = OO ? this.flags | vE : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new Ay(this.metadata?.[vO] ?? 0) : new ey), this.unreliableRecorder
      }
      isFieldUnreliable(OO) {
        const yO = this.encDescriptor;
        return !!yO.hasAnyUnreliable && (OO < 32 ? 0 !== (yO.unreliableBitmask & 1 << OO) : ry.hasUnreliableAtIndex(this.metadata, OO))
      }
      isFieldFullStateOnly(OO) {
        if (this.isFullStateOnly) return !0;
        const yO = this.encDescriptor;
        return !!yO.hasAnyFullStateOnly && (OO < 32 ? 0 !== (yO.fullStateOnlyBitmask & 1 << OO) : ry.hasFullStateOnlyAtIndex(this.metadata, OO))
      }
      isFieldStream(OO) {
        const yO = this.encDescriptor;
        return !!yO.hasAnyStream && (OO < 32 ? 0 !== (yO.streamBitmask & 1 << OO) : ry.hasStreamAtIndex(this.metadata, OO))
      }
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
        this.ref = OO, this.refTarget = yO;
        const EO = OE(OO);
        this.encDescriptor = EO, this.metadata = EO.metadata;
        const kO = EO.isSchema;
        if (this._isSchema = kO, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, kO) {
          const OO = this.metadata?.[vO] ?? 0;
          OO > 7 && (this.ops = new Uint8Array(OO + 1))
        } else this.collDirty = new Map
      }
      _opAt(OO) {
        const yO = this.ops;
        if (void 0 !== yO) return yO[OO];
        const EO = (3 & OO) << 3;
        return OO < 4 ? this.opsLow >>> EO & 255 : this.opsHigh >>> EO & 255
      }
      _opPut(OO, yO) {
        const EO = this.ops;
        if (void 0 !== EO) return void(EO[OO] = yO);
        const kO = (3 & OO) << 3,
          LO = ~(255 << kO);
        OO < 4 ? this.opsLow = this.opsLow & LO | yO << kO : this.opsHigh = this.opsHigh & LO | yO << kO
      }
      _markDirty(OO) {
        OO < 32 ? this.dirtyLow |= 1 << OO : this.dirtyHigh |= 1 << OO - 32
      }
      record(OO, yO) {
        if (this._isSchema) {
          const EO = this._opAt(OO);
          0 === EO ? this._opPut(OO, yO) : (EO === LO.DELETE || EO === LO.ADD && yO === LO.DELETE_AND_ADD) && this._opPut(OO, LO.DELETE_AND_ADD), this._markDirty(OO)
        } else {
          const EO = this.collDirty,
            kO = EO.get(OO);
          let zO;
          zO = void 0 === kO ? yO : kO === LO.DELETE || kO === LO.ADD && yO === LO.DELETE_AND_ADD ? LO.DELETE_AND_ADD : kO, EO.set(OO, zO)
        }
      }
      recordDelete(OO, yO) {
        this._isSchema ? (this._opPut(OO, yO), this._markDirty(OO)) : this.collDirty.set(OO, yO)
      }
      recordRaw(OO, yO) {
        this._isSchema ? (this._opPut(OO, yO), this._markDirty(OO)) : this.collDirty.set(OO, yO)
      }
      recordPure(OO) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, OO])
      }
      operationAt(OO) {
        if (this._isSchema) {
          const yO = this._opAt(OO);
          return 0 === yO ? void 0 : yO
        }
        return this.collDirty.get(OO)
      }
      setOperationAt(OO, yO) {
        if (this._isSchema) this._opPut(OO, yO);
        else {
          const EO = this.collDirty;
          EO.has(OO) && EO.set(OO, yO)
        }
      }
      forEach(OO) {
        this.forEachWithCtx(OO, fE)
      }
      forEachWithCtx(OO, yO) {
        if (this._isSchema) {
          let EO = this.dirtyLow,
            kO = this.dirtyHigh;
          const LO = this.ops;
          if (void 0 !== LO) {
            for (; 0 !== EO;) {
              const kO = EO & -EO,
                zO = 31 - Math.clz32(kO);
              EO ^= kO, yO(OO, zO, LO[zO])
            }
            for (; 0 !== kO;) {
              const EO = kO & -kO,
                zO = 31 - Math.clz32(EO) + 32;
              kO ^= EO, yO(OO, zO, LO[zO])
            }
          } else {
            const kO = this.opsLow,
              LO = this.opsHigh;
            for (; 0 !== EO;) {
              const zO = EO & -EO,
                nO = 31 - Math.clz32(zO);
              EO ^= zO, yO(OO, nO, FE(kO, LO, nO))
            }
          }
          return
        }
        const EO = this.collDirty,
          kO = this.collPureOps;
        if (void 0 !== kO && kO.length > 0) {
          let LO = 0,
            zO = 0;
          for (const [nO, dO] of EO) {
            for (; LO < kO.length && kO[LO][0] <= zO;) {
              const EO = kO[LO++][1];
              yO(OO, -EO, EO)
            }
            yO(OO, nO, dO), zO++
          }
          for (; LO < kO.length;) {
            const EO = kO[LO++][1];
            yO(OO, -EO, EO)
          }
        } else
          for (const [LO, zO] of EO) yO(OO, LO, zO)
      }
      size() {
        return this._isSchema ? Sy(this.dirtyLow) + Sy(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(OO, yO) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const EO = this.collDirty,
          kO = new Map,
          zO = !this.paused && !this.isFullStateOnly;
        if (OO > 0)
          for (const [LO, nO] of EO) LO < OO && kO.set(LO, nO);
        if (zO)
          for (let nO = 0; nO < yO; nO++) kO.set(OO + nO, LO.ADD);
        for (const [LO, nO] of EO) LO >= OO && kO.set(LO + yO, nO);
        this.collDirty = kO, zO && this.root?.enqueueChangeTree(this)
      }
      removeAt(OO, yO) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const EO = this.collDirty,
          kO = OO + yO;
        let LO = !1;
        for (const nO of EO.keys())
          if (nO >= kO) {
            LO = !0;
            break
          } if (!LO) {
          for (let yO = OO; yO < kO; yO++) EO.delete(yO);
          return
        }
        const zO = new Map;
        for (const [nO, dO] of EO) nO < OO ? zO.set(nO, dO) : nO >= kO && zO.set(nO - yO, dO);
        this.collDirty = zO
      }
      unshift(OO) {
        this.insertAt(0, OO)
      }
      setRoot(OO) {
        ! function(OO, yO) {
          OO.root = yO;
          const EO = yO.add(OO);
          zE(OO, OO.parent, OO.parentIndex), EO && DE(OO, yO, UE)
        }(this, OO)
      }
      setParent(OO, yO, EO) {
        wE(this, OO, yO, EO)
      }
      forEachChild(OO) {
        DE(this, OO, bE)
      }
      forEachChildWithCtx(OO, yO) {
        DE(this, OO, yO)
      }
      forEachLive(OO) {
        LE(this, OO, kE)
      }
      forEachLiveWithCtx(OO, yO) {
        LE(this, OO, yO)
      }
      operation(OO) {
        this.paused || this.isFullStateOnly || (this.recordPure(OO), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(OO, yO, EO) {
        if (!this.paused && !this.isFieldFullStateOnly(OO)) {
          if (this.isFieldUnreliable(OO) && !this.isNew) {
            const kO = this.ensureUnreliableRecorder();
            return EO ? kO.recordRaw(OO, yO) : kO.record(OO, yO), void this.root?.enqueueUnreliable(this)
          }
          EO ? this.recordRaw(OO, yO) : this.record(OO, yO), this.root?.enqueueChangeTree(this)
        }
      }
      change(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LO.ADD;
        this._routeAndRecord(OO, yO, !1)
      }
      indexedOperation(OO, yO) {
        this._routeAndRecord(OO, yO, !0)
      }
      getChange(OO) {
        return this.operationAt(OO)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(OO) {
        const yO = this.paused;
        this.paused = !0;
        try {
          return OO()
        } finally {
          this.paused = yO
        }
      }
      markDirty(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LO.ADD;
        const EO = this.paused;
        this.paused = !1;
        try {
          this.change(OO, yO)
        } finally {
          this.paused = EO
        }
      }
      getValue(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[VO](OO, yO)
      }
      delete(OO, yO) {
        if (void 0 === OO) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${OO}'`)
          } catch (nL) {
            console.warn(nL)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(OO)) return this.getValue(OO);
        const EO = this.isFieldUnreliable(OO) && !this.isNew;
        EO ? this.ensureUnreliableRecorder().recordDelete(OO, yO ?? LO.DELETE) : this.recordDelete(OO, yO ?? LO.DELETE);
        const kO = this.getValue(OO);
        return kO && kO[wO] && this.root?.remove(kO[wO]), EO ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), kO
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[UO]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[UO]?.()
      }
      discard() {
        this._isSchema || this.refTarget[UO]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const OO = OO => {
          if (OO < 0) return;
          const yO = this.getValue(OO);
          yO && yO[wO] && yO[wO].discardAll()
        };
        this.forEach(OO), this.unreliableRecorder?.forEach(OO), this.discard()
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
      addParent(OO, yO) {
        ! function(OO, yO, EO) {
          if (OO.parentRef) {
            if (OO.parentRef[wO] === yO[wO]) return void(OO._parentIndex = EO);
            if (yE(OO, ((OO, EO) => OO[wO] === yO[wO]))) return void(OO._parentIndex = EO)
          }
          void 0 === OO.parentRef ? (OO.parentRef = yO, OO._parentIndex = EO) : (OO.extraParents = {
            ref: OO.parentRef,
            index: OO._parentIndex,
            next: OO.extraParents
          }, OO.parentRef = yO, OO._parentIndex = EO)
        }(this, OO, yO)
      }
      setParentIndex(OO, yO) {
        ! function(OO, yO, EO) {
          if (void 0 !== OO.extraParents)
            if (OO.parentRef[wO] !== yO[wO]) {
              for (let kO = OO.extraParents; void 0 !== kO; kO = kO.next)
                if (kO.ref[wO] === yO[wO]) return void(kO.index = EO)
            } else OO._parentIndex = EO;
          else OO._parentIndex = EO
        }(this, OO, yO)
      }
      removeParent() {
        return function(OO, yO) {
          if (OO.parentRef && OO.parentRef[wO] === yO[wO]) return OO.extraParents ? (OO.parentRef = OO.extraParents.ref, OO._parentIndex = OO.extraParents.index, OO.extraParents = OO.extraParents.next) : (OO.parentRef = void 0, OO._parentIndex = void 0), !0;
          let EO = OO.extraParents,
            kO = null;
          for (; EO;) {
            if (EO.ref[wO] === yO[wO]) return kO ? kO.next = EO.next : OO.extraParents = EO.next, !0;
            kO = EO, EO = EO.next
          }
          return void 0 === OO.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(OO) {
        return function(OO, yO) {
          if (void 0 !== OO.parentRef && yO(OO.parentRef, OO._parentIndex)) return {
            ref: OO.parentRef,
            index: OO._parentIndex
          };
          for (let EO = OO.extraParents; void 0 !== EO; EO = EO.next)
            if (yO(EO.ref, EO.index)) return {
              ref: EO.ref,
              index: EO.index
            }
        }(this, OO)
      }
      hasParent(OO) {
        return yE(this, OO)
      }
      indexInParent(OO) {
        return function(OO, yO) {
          if (OO.parentRef && OO.parentRef[wO] === yO[wO]) return OO._parentIndex;
          for (let EO = OO.extraParents; void 0 !== EO; EO = EO.next)
            if (EO.ref[wO] === yO[wO]) return EO.index
        }(this, OO)
      }
      getAllParents() {
        return function(OO) {
          const yO = [];
          OO.parentRef && yO.push({
            ref: OO.parentRef,
            index: OO._parentIndex
          });
          let EO = OO.extraParents;
          for (; EO;) yO.push({
            ref: EO.ref,
            index: EO.index
          }), EO = EO.next;
          return yO
        }(this)
      }
    }
    class jE {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(OO) {
        this.ref = OO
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
      untracked(OO) {
        return OO()
      }
      markDirty() {}
      forEachChild(OO) {
        const yO = this.ref;
        if (yO[bO]) {
          if ("string" !== typeof yO[bO])
            for (const [EO, kO] of yO.entries()) kO && OO(kO[wO], yO._collectionIndexes?.[EO] ?? EO);
          return
        }
        const EO = yO.constructor,
          kO = EO?.[Symbol.metadata];
        if (!kO) return;
        const LO = kO[JO] ?? [];
        for (let zO = 0; zO < LO.length; zO++) {
          const EO = LO[zO],
            nO = yO[kO[EO].name];
          nO && OO(nO[wO], EO)
        }
      }
      forEachChildWithCtx(OO, yO) {
        this.forEachChild(((EO, kO) => yO(OO, EO, kO)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function sE(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
      var EO;
      Object.defineProperty(OO, wO, {
        value: (EO = yO, new jE(EO)),
        enumerable: !1,
        writable: !0
      })
    }

    function oE(OO, yO, EO, kO, zO, nO, BO) {
      void 0 !== BO ? BO(yO, kO, nO) : "string" === typeof EO ? yy[EO]?.(yO, kO, nO) : null != EO[Symbol.metadata] ? (yy.number(yO, kO[dO], nO), (zO & LO.ADD) === LO.ADD && OO.tryEncodeTypeId(yO, EO, kO.constructor, nO)) : yy.number(yO, kO[dO], nO)
    }
    const iE = function(OO, yO, EO, kO, zO, nO, dO, BO) {
        if (yO[nO.offset++] = 255 & (kO | zO), zO === LO.DELETE) return;
        const HO = EO.encDescriptor,
          QO = EO.ref,
          hO = QO[cO][kO] ?? QO[HO.names[kO]];
        oE(OO, yO, HO.types[kO], hO, zO, nO, HO.encoders[kO])
      },
      lE = function(OO, yO, EO, kO, zO, nO) {
        if (yO[nO.offset++] = 255 & zO, yy.number(yO, kO, nO), zO === LO.DELETE) return;
        const dO = EO.ref;
        if ((zO & LO.ADD) === LO.ADD) {
          const OO = dO.$indexes.get(kO);
          yy.string(yO, OO, nO)
        }
        oE(OO, yO, dO[bO], dO[VO](kO), zO, nO)
      },
      TE = function(OO, yO, EO, kO, zO, nO) {
        if (yO[nO.offset++] = 255 & zO, yy.number(yO, kO, nO), zO === LO.DELETE) return;
        const dO = EO.ref;
        oE(OO, yO, dO[bO], dO[VO](kO), zO, nO)
      },
      uE = function(OO, yO, EO, kO, zO, nO) {
        const dO = EO.ref;
        (zO & LO.ADD) === LO.ADD && "function" === typeof dO.set ? lE(OO, yO, EO, kO, zO, nO) : TE(OO, yO, EO, kO, zO, nO)
      },
      qE = function(OO, yO, EO, kO, zO, nO, BO, HO) {
        const QO = EO.refTarget,
          hO = QO[bO],
          tO = "string" !== typeof hO;
        let gO;
        if (HO && EO.isFiltered && tO) {
          const OO = QO.tmpItems[kO];
          if (!OO) return;
          if (gO = OO[dO], zO === LO.DELETE) zO = LO.DELETE_BY_REFID;
          else if ((zO & LO.ADD) === LO.ADD) zO = LO.ADD_BY_REFID;
          else if ((zO & LO.MOVE) === LO.MOVE) return
        } else if (zO === LO.DELETE && tO) {
          const OO = QO.tmpItems[kO];
          if (!OO) return;
          gO = OO[dO], zO = LO.DELETE_BY_REFID
        } else gO = kO;
        if (yO[nO.offset++] = 255 & zO, yy.number(yO, gO, nO), zO === LO.DELETE || zO === LO.DELETE_BY_REFID) return;
        oE(OO, yO, hO, QO[VO](kO, BO), zO, nO)
      };

    function xE(OO, yO, EO, kO, zO, nO, BO) {
      const HO = OO.resyncVisited;
      let QO = HO.get(OO.currentRefId);
      if (void 0 === QO && HO.set(OO.currentRefId, QO = new Set), QO.add(kO), void 0 !== zO && EO === LO.ADD && zO !== nO) {
        const EO = zO[dO];
        void 0 !== EO && (OO.root.removeRef(EO), BO?.push({
          ref: yO,
          refId: OO.currentRefId,
          op: LO.DELETE,
          dynamicIndex: kO,
          value: void 0,
          previousValue: zO
        }))
      }
    }

    function NE(OO, yO, EO, kO) {
      const LO = yO[dO];
      if (void 0 === LO || EO.has(LO)) return;
      EO.add(LO);
      const zO = yO.constructor[Symbol.metadata],
        nO = zO?.[JO];
      if (void 0 === nO) return;
      const BO = zO[sO];
      for (let dO = 0; dO < nO.length; dO++) {
        const LO = nO[dO];
        if (void 0 !== BO && BO.includes(LO)) continue;
        const HO = zO[LO],
          QO = yO[HO.name];
        QO && (pk.is(HO.type) ? NE(OO, QO, EO, kO) : IE(OO, QO, EO, kO))
      }
    }

    function IE(OO, yO, EO, kO) {
      const zO = yO[DO] ?? yO,
        nO = zO[dO];
      if (void 0 === nO || EO.has(nO)) return;
      EO.add(nO);
      const BO = OO.resyncVisited.get(nO);
      if (void 0 === BO) return;
      const HO = OO.root;
      zO[gO](BO, ((OO, EO) => {
        kO?.push({
          ref: yO,
          refId: nO,
          op: LO.DELETE,
          dynamicIndex: EO,
          value: void 0,
          previousValue: OO
        });
        const zO = OO?.[dO];
        void 0 !== zO && HO.removeRef(zO)
      }), (yO => {
        pk.isSchema(yO) && NE(OO, yO, EO, kO)
      }))
    }
    const YE = 1,
      XE = 2,
      aE = 3,
      CE = 4,
      PE = 5;

    function rE(OO, yO, EO, kO, zO, nO, BO, HO, QO) {
      const hO = OO.root;
      let VO;
      if ((yO & LO.DELETE) === LO.DELETE) {
        const OO = zO?.[dO];
        void 0 !== OO && hO.removeRef(OO), yO !== LO.DELETE_AND_ADD && EO[tO](kO), VO = void 0
      }
      if (yO === LO.DELETE);
      else if ("string" === typeof nO) VO = Ry[nO](BO, HO);
      else if (Ty(nO)) VO = function(OO, yO, EO) {
        return qy(OO, (0, Ry[OO.wire])(yO, EO))
      }(nO.quantized, BO, HO);
      else if (pk.is(nO)) {
        const EO = Ry.number(BO, HO);
        if (VO = hO.refs.get(EO), (yO & LO.ADD) === LO.ADD) {
          const kO = OO.getInstanceType(BO, HO, nO);
          VO || (VO = OO.createInstanceOfType(kO)), hO.addRef(EO, VO, VO !== zO || yO === LO.DELETE_AND_ADD && VO === zO)
        }
      } else {
        const EO = (gO = Object.keys(nO)[0], Ky[gO]),
          kO = Ry.number(BO, HO);
        null !== OO.resyncVisited && function(OO, yO) {
          const EO = OO.resyncVisited;
          EO.has(yO) || EO.set(yO, new Set)
        }(OO, kO);
        const tO = hO.refs.has(kO) ? zO || hO.refs.get(kO) : EO.constructor.initializeForDecoder();
        if (VO = tO.clone(!0), VO[bO] = Object.values(nO)[0], zO) {
          let OO = zO[dO];
          if (void 0 !== OO && kO !== OO) {
            (yO & LO.DELETE) !== LO.DELETE && hO.removeRef(OO);
            const EO = zO.entries();
            let kO;
            for (;
              (kO = EO.next()) && !kO.done;) {
              const [yO, EO] = kO.value;
              "object" === typeof EO && (OO = EO[dO]), QO?.push({
                ref: zO,
                refId: OO,
                op: LO.DELETE,
                field: yO,
                value: void 0,
                previousValue: EO
              })
            }
          }
        }
        hO.addRef(kO, VO, tO !== zO || yO === LO.DELETE_AND_ADD && tO === zO)
      }
      var gO;
      return VO
    }
    const WE = function(OO, yO, EO, kO, LO) {
        const zO = yO[EO.offset++],
          nO = kO.constructor[Symbol.metadata],
          dO = zO >> 6 << 6,
          BO = zO % (dO || 255),
          HO = nO[BO];
        if (void 0 === HO) return console.warn("@colyseus/schema: field not defined at", {
          index: BO,
          ref: kO.constructor.name,
          metadata: nO
        }), -1;
        const QO = !0 === HO.deprecated,
          hO = QO ? void 0 : kO[VO](BO),
          tO = rE(OO, dO, kO, BO, hO, HO.type, yO, EO, LO);
        QO || (null !== tO && void 0 !== tO && (kO[HO.name] = tO), hO !== tO && LO?.push({
          ref: kO,
          refId: OO.currentRefId,
          op: dO,
          field: HO.name,
          value: tO,
          previousValue: hO
        }))
      },
      AE = function(OO, yO, EO, kO, zO) {
        const nO = kO[DO] ?? kO,
          dO = yO[EO.offset++];
        if (dO === LO.CLEAR) return OO.removeChildRefs(nO, zO), void nO.clear();
        const BO = Ry.number(yO, EO),
          HO = nO[bO],
          QO = nO.constructor.COLLECTION_KIND;
        let hO;
        (dO & LO.ADD) === LO.ADD ? QO === YE ? (hO = Ry.string(yO, EO), nO.setIndex(BO, hO)) : hO = BO : hO = nO.getIndex(BO);
        const tO = nO[VO](BO),
          gO = rE(OO, dO, kO, BO, tO, HO, yO, EO, zO);
        if (null !== OO.resyncVisited && xE(OO, kO, dO, hO, tO, gO, zO), null !== gO && void 0 !== gO) switch (QO) {
          case YE:
            nO.$items.set(hO, gO);
            break;
          case XE:
            nO.$setAt(BO, gO, null !== OO.resyncVisited && dO === LO.ADD ? LO.REPLACE : dO);
            break;
          case aE:
          case CE:
          case PE:
            nO.$items.has(BO) || (nO.$items.set(BO, gO), "number" === typeof nO.$refId && BO >= nO.$refId && (nO.$refId = BO + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${nO.constructor?.name} \u2014 item at index ${BO} was not stored.`)
        }
        tO !== gO && zO?.push({
          ref: kO,
          refId: OO.currentRefId,
          op: dO,
          dynamicIndex: hO,
          value: gO,
          previousValue: tO
        })
      },
      eE = function(OO, yO, EO, kO, zO) {
        const nO = kO[DO] ?? kO;
        let dO, BO = yO[EO.offset++];
        if (BO === LO.CLEAR) return OO.removeChildRefs(nO, zO), void nO.clear();
        if (BO === LO.REVERSE) return void nO.items.reverse();
        if (BO === LO.DELETE_BY_REFID) {
          const BO = Ry.number(yO, EO),
            HO = OO.root.refs.get(BO);
          if (void 0 === HO) return;
          if (OO.root.removeRef(BO), dO = nO.findIndex((OO => OO === HO)), -1 === dO) return;
          return nO[tO](dO), void zO?.push({
            ref: kO,
            refId: OO.currentRefId,
            op: LO.DELETE,
            dynamicIndex: dO,
            value: void 0,
            previousValue: HO
          })
        }
        if (BO === LO.ADD_BY_REFID) {
          const kO = Ry.number(yO, EO),
            LO = OO.root.refs.get(kO);
          LO && (dO = nO.findIndex((OO => OO === LO))), -1 !== dO && void 0 !== dO || (dO = nO.length)
        } else dO = Ry.number(yO, EO);
        const HO = nO[bO];
        let QO = dO;
        const hO = nO.items[dO],
          VO = rE(OO, BO, kO, dO, hO, HO, yO, EO, zO);
        null !== OO.resyncVisited && xE(OO, kO, BO, dO, hO, VO, zO), null !== VO && void 0 !== VO && VO !== hO && nO.$setAt(dO, VO, null !== OO.resyncVisited && BO === LO.ADD ? LO.REPLACE : BO), hO !== VO && zO?.push({
          ref: kO,
          refId: OO.currentRefId,
          op: BO,
          dynamicIndex: QO,
          value: VO,
          previousValue: hO
        })
      };
    class SE extends Error {}

    function ME(OO, yO, EO, kO) {
      if (!(OO instanceof yO)) throw new SE(`a '${yO.name}' was expected, but '${OO&&OO.constructor.name}' was provided in ${EO.constructor.name}#${kO}`)
    }
    const Ok = (OO, yO) => {
        const EO = OO.toString(),
          kO = yO.toString();
        return EO < kO ? -1 : EO > kO ? 1 : 0
      },
      yk = {
        get: (OO, yO) => "symbol" === typeof yO || isNaN(yO) ? Reflect.get(OO, yO) : OO.items[yO],
        set: (OO, yO, EO) => {
          if ("symbol" !== typeof yO && !isNaN(yO)) {
            if (void 0 === EO || null === EO) OO.$deleteAt(yO);
            else {
              let kO;
              if (EO[wO]) {
                ME(EO, OO[bO], OO, yO);
                const zO = OO.items[yO];
                OO.isMovingItems ? (kO = OO.$wireIndex(Number(yO)), void 0 !== zO ? EO[wO].isNew ? OO[wO].indexedOperation(kO, LO.MOVE_AND_ADD) : (OO[wO].getChange(kO) & LO.DELETE) === LO.DELETE ? OO[wO].indexedOperation(kO, LO.DELETE_AND_MOVE) : OO[wO].indexedOperation(kO, LO.MOVE) : EO[wO].isNew && OO[wO].indexedOperation(kO, LO.ADD), EO[wO].setParent(OO, OO[wO].root, kO)) : kO = OO.$changeAt(Number(yO), EO), void 0 !== zO && zO[wO].root?.remove(zO[wO])
              } else kO = OO.$changeAt(Number(yO), EO);
              OO.items[yO] = EO, void 0 !== kO && (OO.tmpItems[kO] = EO)
            }
            return !0
          }
          return Reflect.set(OO, yO, EO)
        },
        deleteProperty: (OO, yO) => ("number" === typeof yO ? OO.$deleteAt(yO) : delete OO[yO], !0),
        has: (OO, yO) => "symbol" === typeof yO || isNaN(Number(yO)) ? Reflect.has(OO, yO) : Reflect.has(OO.items, yO)
      };
    class Ek {
      [wO];
      [dO];
      [DO];
      [bO];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[HO] = qE;
      static[QO] = eE;
      static COLLECTION_KIND = XE;
      static[hO](OO, yO, EO) {
        if (!EO) return !0;
        const kO = OO[DO] ?? OO;
        return "string" === typeof kO[bO] || EO.isChangeTreeVisible(kO.tmpItems[yO]?.[wO])
      }
      static is(OO) {
        return Array.isArray(OO) || void 0 !== OO.array
      }
      static from(OO) {
        return new Ek(...Array.from(OO))
      }
      constructor() {
        this[bO] = void 0, this[DO] = this;
        const OO = new Proxy(this, yk);
        return Object.defineProperty(this, wO, {
          value: new mE(OO, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), OO
      }
      static initializeForDecoder() {
        const OO = Object.create(Ek.prototype);
        OO.items = [], OO.isMovingItems = !1, OO._needsCompaction = !1, OO[bO] = void 0, OO[DO] = OO;
        const yO = new Proxy(OO, yk);
        return sE(OO, yO), yO
      }
      set length(OO) {
        0 === OO ? this.clear() : OO < this.items.length ? this.splice(OO, this.length - OO) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[wO].pause()
      }
      resumeTracking() {
        this[wO].resume()
      }
      untracked(OO) {
        return this[wO].untracked(OO)
      }
      get isTrackingPaused() {
        return this[wO].paused
      }
      push() {
        const OO = this[DO],
          yO = OO.items,
          EO = OO.tmpItems,
          kO = OO[wO],
          zO = OO[bO];
        let nO = EO.length;
        for (let dO = 0, BO = arguments.length; dO < BO; dO++, nO++) {
          const BO = dO < 0 || arguments.length <= dO ? void 0 : arguments[dO];
          if (void 0 === BO || null === BO) return;
          "object" === typeof BO && zO && ME(BO, zO, OO, dO), kO.indexedOperation(nO, LO.ADD), yO.push(BO), EO.push(BO), BO[wO]?.setParent(this, kO.root, nO)
        }
        return nO
      }
      pop() {
        const OO = this[DO],
          yO = OO.tmpItems,
          EO = OO.deletedIndexes;
        let kO = -1;
        for (let zO = yO.length - 1; zO >= 0; zO--)
          if (!0 !== EO[zO]) {
            kO = zO;
            break
          } if (kO < 0) return;
        const LO = OO.$isUnsentAdd(kO);
        return OO[wO].delete(kO), LO ? OO.$cancelAdd(kO) : EO[kO] = !0, OO.items.pop()
      }
      at(OO) {
        return OO < 0 && (OO += this.length), this.items[OO]
      }
      $wireIndex(OO) {
        const yO = this.deletedIndexes;
        if (0 === yO.length) return OO;
        const EO = this.tmpItems;
        let kO = 0;
        for (let LO = 0; LO < EO.length; LO++)
          if (!0 !== yO[LO]) {
            if (kO === OO) return LO;
            kO++
          } return EO.length + (OO - kO)
      }
      $isUnsentAdd(OO) {
        const yO = this[wO];
        return 0 === (576 & yO.flags) && !yO.paused && "string" !== typeof this[bO] && yO.operationAt(OO) === LO.ADD
      }
      $cancelAdd(OO) {
        let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const EO = this[wO],
          kO = this.tmpItems[OO];
        this.tmpItems.splice(OO, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(OO, 1), EO.removeAt(OO, 1);
        const LO = kO?.[wO];
        void 0 !== LO && void 0 === LO.root && LO.removeParent(this), yO && this.$reindexChildren(OO)
      }
      $reindexChildren(OO, yO) {
        if (!this[wO].hasFilteredFields) return;
        if ("string" === typeof this[bO]) return;
        const EO = this.tmpItems,
          kO = EO.length;
        if (void 0 !== yO)
          for (; OO < kO && EO[OO] === yO[OO];) OO++;
        for (let LO = OO; LO < kO; LO++) EO[LO]?.[wO]?.setParentIndex(this, LO)
      }
      $changeAt(OO, yO) {
        if (void 0 === yO || null === yO) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[OO] === yO) return;
        const EO = void 0 !== this.items[OO] ? "object" === typeof yO ? LO.DELETE_AND_ADD : LO.REPLACE : LO.ADD,
          kO = this.$wireIndex(OO),
          zO = this[wO];
        return zO.change(kO, EO), yO[wO]?.setParent(this, zO.root, kO), kO
      }
      $deleteAt(OO, yO) {
        this[wO].delete(this.$wireIndex(OO), yO)
      }
      $setAt(OO, yO, EO) {
        EO === LO.ADD && void 0 !== this.items[OO] ? this.items.splice(OO, 0, yO) : EO === LO.DELETE_AND_MOVE ? (this.items.splice(OO, 1), this.items[OO] = yO) : (OO > this.items.length && (this._needsCompaction = !0), this.items[OO] = yO)
      }
      clear() {
        const OO = this[DO];
        if (0 === OO.items.length) return;
        const yO = OO[wO];
        yO.forEachChild(((OO, EO) => {
          yO.root?.remove(OO)
        })), yO.discard(), yO.operation(LO.CLEAR), OO.items.length = 0, OO.tmpItems.length = 0
      } [RO]() {
        const OO = this[DO] ?? this,
          yO = OO[wO];
        if (yO.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const EO = OO.items;
        for (let kO = 0; kO < EO.length; kO++) EO[kO]?.[RO]?.();
        OO.items.length = 0, OO.tmpItems.length = 0, OO.deletedIndexes.length = 0, yO.recycle(), OO[dO] = void 0
      }
      concat() {
        return new Ek(...this.items.concat(...arguments))
      }
      join(OO) {
        return this.items.join(OO)
      }
      reverse() {
        const OO = this[DO],
          yO = OO[wO];
        if (yO.has() || OO.deletedIndexes.length > 0) {
          const yO = OO.items.slice().reverse();
          return this.clear(), this.push(...yO), this
        }
        return yO.operation(LO.REVERSE), OO.items.reverse(), OO.tmpItems.reverse(), OO.$reindexChildren(0), this
      }
      shift() {
        const OO = this[DO],
          yO = OO.items;
        if (0 === yO.length) return;
        const EO = OO[wO],
          kO = OO.deletedIndexes;
        let zO = 0;
        for (; !0 === kO[zO];) zO++;
        const nO = OO.$isUnsentAdd(zO);
        return EO.delete(zO, LO.DELETE), nO ? OO.$cancelAdd(zO) : kO[zO] = !0, yO.shift()
      }
      slice(OO, yO) {
        const EO = new Ek;
        return EO.push(...this.items.slice(OO, yO)), EO
      }
      sort() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ok;
        const yO = this[DO];
        yO.isMovingItems = !0;
        const EO = yO[wO];
        return yO.items.sort(OO).forEach(((OO, yO) => EO.change(yO, LO.REPLACE))), yO.tmpItems.sort(OO), yO.$reindexChildren(0), yO.isMovingItems = !1, this
      }
      splice(OO, yO) {
        const EO = this[DO],
          kO = EO[wO],
          zO = EO.items,
          nO = EO.tmpItems,
          dO = EO.deletedIndexes,
          BO = zO.length,
          HO = nO.length;
        for (var QO = arguments.length, hO = new Array(QO > 2 ? QO - 2 : 0), VO = 2; VO < QO; VO++) hO[VO - 2] = arguments[VO];
        const tO = hO.length,
          gO = [];
        for (let LO = 0; LO < HO; LO++) !0 !== dO[LO] && gO.push(LO);
        let bO;
        if (BO > OO) {
          void 0 === yO && (yO = BO - OO);
          for (let zO = OO; zO < OO + yO; zO++) {
            const OO = gO[zO],
              yO = EO.$isUnsentAdd(OO);
            kO.delete(OO, LO.DELETE), yO ? (bO ??= []).push(OO) : dO[OO] = !0
          }
        } else yO = 0;
        if (tO > 0) {
          const zO = gO[OO] ?? BO,
            HO = Math.min(tO, yO);
          for (let OO = 0; OO < HO; OO++) {
            const yO = zO + OO;
            let EO;
            const BO = void 0 !== bO ? bO.indexOf(yO) : -1; - 1 !== BO ? (bO.splice(BO, 1), EO = LO.ADD) : EO = dO[yO] ? LO.DELETE_AND_ADD : LO.ADD, kO.indexedOperation(yO, EO), nO[yO] = hO[OO], dO[yO] = !1, hO[OO][wO]?.setParent(this, kO.root, yO)
          }
          const QO = tO - HO;
          if (QO > 0) {
            const OO = zO + HO;
            kO.insertAt(OO, QO);
            for (let yO = 0; yO < QO; yO++) hO[HO + yO][wO]?.setParent(this, kO.root, OO + yO);
            dO.length > 0 && dO.splice(OO, 0, ...new Array(QO).fill(!1)), nO.splice(OO, 0, ...hO.slice(HO)), EO.$reindexChildren(OO + QO)
          }
        }
        if (void 0 !== bO && bO.length > 0) {
          for (let OO = bO.length - 1; OO >= 0; OO--) EO.$cancelAdd(bO[OO], !1);
          EO.$reindexChildren(bO[0])
        }
        return kO.root?.enqueueChangeTree(kO), zO.splice(OO, yO, ...hO)
      }
      unshift() {
        const OO = this[DO],
          yO = OO[wO];
        yO.unshift(arguments.length);
        for (let kO = 0; kO < arguments.length; kO++)(kO < 0 || arguments.length <= kO ? void 0 : arguments[kO])?.[wO]?.setParent(this, yO.root, kO);
        const EO = OO.deletedIndexes;
        return EO.length > 0 && EO.unshift(...new Array(arguments.length).fill(!1)), OO.tmpItems.unshift(...arguments), OO.$reindexChildren(arguments.length), OO.items.unshift(...arguments)
      }
      indexOf(OO, yO) {
        return this.items.indexOf(OO, yO)
      }
      lastIndexOf(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(OO, yO)
      }
      every(OO, yO) {
        return this.items.every(OO, yO)
      }
      some(OO, yO) {
        return this.items.some(OO, yO)
      }
      forEach(OO, yO) {
        return this.items.forEach(OO, yO)
      }
      map(OO, yO) {
        return this.items.map(OO, yO)
      }
      filter(OO, yO) {
        return this.items.filter(OO, yO)
      }
      reduce(OO, yO) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(OO, yO) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(OO, yO) {
        return this.items.find(OO, yO)
      }
      findIndex(OO, yO) {
        return this.items.findIndex(OO, yO)
      }
      fill(OO, yO, EO) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(OO, yO, EO) {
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
        return Ek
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
      includes(OO, yO) {
        return this.items.includes(OO, yO)
      }
      flatMap(OO, yO) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(OO) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(OO, yO) {
        const EO = this.items.slice();
        return OO < 0 && (OO += this.length), EO[OO] = yO, new Ek(...EO)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(OO) {
        return this.items.slice().sort(OO)
      }
      toSpliced(OO, yO) {
        for (var EO = arguments.length, kO = new Array(EO > 2 ? EO - 2 : 0), LO = 2; LO < EO; LO++) kO[LO - 2] = arguments[LO];
        const zO = this.items.slice();
        return zO.splice.apply(zO, arguments), zO
      }
      shuffle() {
        return this.move((OO => {
          let yO = this.items.length;
          for (; 0 != yO;) {
            let OO = Math.floor(Math.random() * yO);
            yO--, [this[yO], this[OO]] = [this[OO], this[yO]]
          }
        }))
      }
      move(OO) {
        return this.isMovingItems = !0, OO(this), this.isMovingItems = !1, this
      } [VO](OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const EO = this[DO] ?? this;
        return yO || EO.deletedIndexes[OO] ? EO.items[OO] : EO.tmpItems[OO] || EO.items[OO]
      } [tO](OO) {
        const yO = this[DO] ?? this;
        yO.items[OO] = void 0, yO._needsCompaction = !0
      } [UO]() {
        const OO = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, OO), this.deletedIndexes.length = 0)
      } [KO]() {
        const OO = this[DO] ?? this;
        OO._needsCompaction && (OO._needsCompaction = !1, OO.items = OO.items.filter((OO => void 0 !== OO)))
      } [gO](OO, yO, EO) {
        const kO = this[DO] ?? this,
          LO = kO.items;
        let zO = !1;
        for (let nO = 0; nO < LO.length; nO++) {
          const dO = LO[nO];
          OO.has(nO) ? EO(dO) : (zO = !0, yO(dO, nO), kO[tO](nO))
        }
        zO && kO[KO]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((OO => "function" === typeof OO.toJSON ? OO.toJSON() : OO))
      }
      clone(OO) {
        let yO;
        return OO ? (yO = new Ek, yO.push(...this.items)) : yO = new Ek(...this.map((OO => OO[wO] ? OO.clone() : OO))), yO
      }
    }
    Fy("array", {
      constructor: Ek
    });
    class kk {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(OO) {
        const yO = this.indexByKey[OO];
        return void 0 === yO ? void 0 : yO
      }
      assign(OO) {
        const yO = this.nextIndex++;
        return this.indexByKey[OO] = yO, this.keyByIndex.set(yO, OO), yO
      }
      snapshot(OO, yO) {
        (this.snapshots ??= new Map).set(OO, yO)
      }
      forgetSnapshot(OO) {
        this.snapshots?.delete(OO)
      }
      snapshotAt(OO) {
        return this.snapshots?.get(OO)
      }
      setIndex(OO, yO) {
        this.keyByIndex.set(OO, yO), this.indexByKey[yO] = OO
      }
      keyOf(OO) {
        return this.keyByIndex.get(OO)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [OO] of this.snapshots) {
            const yO = this.keyByIndex.get(OO);
            void 0 !== yO && (delete this.indexByKey[yO], this.keyByIndex.delete(OO))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Lk {
      [wO];
      [dO];
      childType;
      [bO];
      $items = new Map;
      journal = new kk;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(OO) {
        (this._stream ??= Zy()).maxPerTick = OO
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(OO) {
        (this._stream ??= Zy()).priority = OO
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[HO] = lE;
      static[QO] = AE;
      static COLLECTION_KIND = YE;
      static[hO](OO, yO, EO) {
        if (!EO || "string" === typeof OO[bO]) return !0;
        const kO = OO[VO](yO) ?? OO.journal.snapshotAt(yO);
        return EO.isChangeTreeVisible(kO[wO])
      }
      static is(OO) {
        return void 0 !== OO.map
      }
      constructor(OO) {
        if (Object.defineProperty(this, wO, {
            value: new mE(this),
            enumerable: !1,
            writable: !0
          }), this[bO] = void 0, OO)
          if (OO instanceof Map || OO instanceof Lk) OO.forEach(((OO, yO) => this.set(yO, OO)));
          else
            for (const yO in OO) this.set(yO, OO[yO])
      }
      static initializeForDecoder() {
        const OO = Object.create(Lk.prototype);
        return OO.$items = new Map, OO.journal = new kk, OO[bO] = void 0, sE(OO), OO
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Lk
      }
      set(OO, yO) {
        if (void 0 === yO || null === yO) throw new Error(`MapSchema#set('${OO}', ${yO}): trying to set ${yO} value on '${OO}'.`);
        "object" === typeof yO && this[bO] && ME(yO, this[bO], this, OO), OO = OO.toString();
        const EO = this[wO],
          kO = void 0 !== yO[wO],
          zO = this.journal;
        let nO, dO = zO.indexOf(OO);
        if (void 0 !== dO) {
          nO = LO.REPLACE;
          const EO = this.$items.get(OO);
          if (EO === yO) return;
          kO && (nO = LO.DELETE_AND_ADD, void 0 !== EO && EO[wO].root?.remove(EO[wO])), void 0 !== zO.snapshotAt(dO) && zO.forgetSnapshot(dO)
        } else dO = zO.assign(OO), nO = LO.ADD;
        return this.$items.set(OO, yO), nO === LO.ADD && EO.isStreamCollection ? void 0 !== EO.root && Jy(this, EO.root, dO) : EO.change(dO, nO), kO && yO[wO].setParent(this, EO.root, dO), this
      }
      get(OO) {
        return this.$items.get(OO)
      }
      getOrInsert(OO, yO) {
        return this.$items.has(OO) ? this.$items.get(OO) : (this.set(OO, yO), yO)
      }
      getOrInsertComputed(OO, yO) {
        if (this.$items.has(OO)) return this.$items.get(OO);
        const EO = yO(OO);
        return this.set(OO, EO), EO
      }
      delete(OO) {
        if (!this.$items.has(OO)) return !1;
        const yO = this.journal.indexOf(OO),
          EO = this.$items.get(OO),
          kO = this[wO];
        if (kO.isStreamCollection) {
          const LO = kO.root;
          let zO = !1;
          return void 0 !== LO && (zO = py(this, LO, this[dO], yO)), void 0 !== EO?.[wO] && LO?.remove(EO[wO]), this.$items.delete(OO), zO || this.journal.snapshot(yO, EO), !0
        }
        return this.journal.snapshot(yO, EO), kO.delete(yO), this.$items.delete(OO)
      }
      clear() {
        const OO = this[wO];
        OO.discard(), OO.forEachChild(((yO, EO) => {
          OO.root?.remove(yO)
        })), this.journal.reset(), this.$items.clear(), OO.operation(LO.CLEAR)
      } [RO]() {
        const OO = this[wO];
        if (OO.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((OO => OO?.[RO]?.())), this.$items.clear(), this.journal.reset(), OO.recycle(), this[dO] = void 0
      }
      has(OO) {
        return this.$items.has(OO)
      }
      forEach(OO) {
        this.$items.forEach(OO)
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
        this[wO].pause()
      }
      resumeTracking() {
        this[wO].resume()
      }
      untracked(OO) {
        return this[wO].untracked(OO)
      }
      get isTrackingPaused() {
        return this[wO].paused
      }
      setIndex(OO, yO) {
        this.journal.setIndex(OO, yO)
      }
      getIndex(OO) {
        return this.journal.keyOf(OO)
      } [VO](OO) {
        const yO = this.journal.keyOf(OO);
        return void 0 !== yO ? this.$items.get(yO) : void 0
      } [tO](OO) {
        const yO = this.journal.keyOf(OO);
        void 0 !== yO && (this.$items.delete(yO), this.journal.keyByIndex.delete(OO))
      } [gO](OO, yO, EO) {
        let kO = null;
        if (this.$items.forEach(((LO, zO) => {
            OO.has(zO) ? EO(LO) : ((kO ??= new Set).add(zO), yO(LO, zO))
          })), null !== kO) {
          kO.forEach((OO => {
            this.$items.delete(OO), delete this.journal.indexByKey[OO]
          }));
          const OO = [];
          this.journal.keyByIndex.forEach(((yO, EO) => {
            kO.has(yO) && OO.push(EO)
          }));
          for (let yO = 0; yO < OO.length; yO++) this.journal.keyByIndex.delete(OO[yO])
        }
      } [UO]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(OO) {
        oy(this, OO)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (OO => {
          let [yO, EO] = OO;
          return [yO, "function" === typeof EO.toJSON ? EO.toJSON() : EO]
        })))
      }
      clone(OO) {
        let yO;
        return OO ? yO = Object.assign(new Lk, this) : (yO = new Lk, this.forEach(((OO, EO) => {
          OO[wO] ? yO.set(EO, OO.clone()) : yO.set(EO, OO)
        }))), yO
      }
    }
    Fy("map", {
      constructor: Lk
    });
    class zk {
      [wO];
      [dO];
      [bO];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(OO) {
        (this._stream ??= Zy()).maxPerTick = OO
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(OO) {
        (this._stream ??= Zy()).priority = OO
      }
      static[HO] = TE;
      static[QO] = AE;
      static COLLECTION_KIND = CE;
      static[hO](OO, yO, EO) {
        return !EO || "string" === typeof OO[bO] || EO.isChangeTreeVisible((OO[VO](yO) ?? OO.deletedItems[yO])[wO])
      }
      static is(OO) {
        return void 0 !== OO.collection
      }
      constructor(OO) {
        Object.defineProperty(this, wO, {
          value: new mE(this),
          enumerable: !1,
          writable: !0
        }), this[bO] = void 0, OO && OO.forEach((OO => this.add(OO)))
      }
      static initializeForDecoder() {
        const OO = Object.create(zk.prototype);
        return OO.$items = new Map, OO.deletedItems = {}, OO.$refId = 0, OO[bO] = void 0, sE(OO), OO
      }
      add(OO) {
        const yO = this.$refId++,
          EO = this[wO];
        return this.$items.set(yO, OO), EO.isStreamCollection ? void 0 !== EO.root && Jy(this, EO.root, yO) : EO.change(yO), void 0 !== OO[wO] && OO[wO].setParent(this, EO.root, yO), yO
      }
      at(OO) {
        const yO = Array.from(this.$items.keys())[OO];
        return this.$items.get(yO)
      }
      entries() {
        return this.$items.entries()
      }
      delete(OO) {
        const yO = this.$items.entries();
        let EO, kO;
        for (;
          (kO = yO.next()) && !kO.done;)
          if (OO === kO.value[1]) {
            EO = kO.value[0];
            break
          } if (void 0 === EO) return !1;
        const LO = this[wO];
        if (LO.isStreamCollection) {
          const OO = LO.root,
            yO = this.$items.get(EO);
          return void 0 !== OO && py(this, OO, this[dO], EO), void 0 !== yO?.[wO] && OO?.remove(yO[wO]), this.deletedItems[EO] = yO, this.$items.delete(EO)
        }
        return this.deletedItems[EO] = LO.delete(EO), this.$items.delete(EO)
      }
      clear() {
        const OO = this[wO];
        OO.discard(), OO.forEachChild(((yO, EO) => {
          OO.root?.remove(yO)
        })), this.$items.clear(), OO.operation(LO.CLEAR)
      } [RO]() {
        const OO = this[wO];
        if (OO.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((OO => OO?.[RO]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, OO.recycle(), this[dO] = void 0
      }
      has(OO) {
        return Array.from(this.$items.values()).some((yO => yO === OO))
      }
      forEach(OO) {
        this.$items.forEach(((yO, EO, kO) => OO(yO, EO, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[wO].pause()
      }
      resumeTracking() {
        this[wO].resume()
      }
      untracked(OO) {
        return this[wO].untracked(OO)
      }
      get isTrackingPaused() {
        return this[wO].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(OO, yO) {}
      getIndex(OO) {
        return OO
      } [VO](OO) {
        return this.$items.get(OO)
      } [tO](OO) {
        this.$items.delete(OO)
      } [gO](OO, yO, EO) {
        let kO = null;
        if (this.$items.forEach(((LO, zO) => {
            OO.has(zO) ? EO(LO) : ((kO ??= []).push(zO), yO(LO, zO))
          })), null !== kO)
          for (let LO = 0; LO < kO.length; LO++) this[tO](kO[LO])
      } [UO]() {
        for (const OO in this.deletedItems) delete this.deletedItems[OO]
      }
      _dropView(OO) {
        oy(this, OO)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const OO = [];
        return this.forEach(((yO, EO) => {
          OO.push("function" === typeof yO.toJSON ? yO.toJSON() : yO)
        })), OO
      }
      clone(OO) {
        let yO;
        return OO ? yO = Object.assign(new zk, this) : (yO = new zk, this.forEach((OO => {
          OO[wO] ? yO.add(OO.clone()) : yO.add(OO)
        }))), yO
      }
    }
    Fy("collection", {
      constructor: zk
    });
    class nk {
      [wO];
      [dO];
      [bO];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(OO) {
        (this._stream ??= Zy()).maxPerTick = OO
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(OO) {
        (this._stream ??= Zy()).priority = OO
      }
      static[HO] = TE;
      static[QO] = AE;
      static COLLECTION_KIND = aE;
      static[hO](OO, yO, EO) {
        return !EO || "string" === typeof OO[bO] || EO.isVisible((OO[VO](yO) ?? OO.deletedItems[yO])[wO])
      }
      static is(OO) {
        return void 0 !== OO.set
      }
      constructor(OO) {
        Object.defineProperty(this, wO, {
          value: new mE(this),
          enumerable: !1,
          writable: !0
        }), this[bO] = void 0, OO && OO.forEach((OO => this.add(OO)))
      }
      static initializeForDecoder() {
        const OO = Object.create(nk.prototype);
        return OO.$items = new Map, OO.deletedItems = {}, OO.$refId = 0, OO[bO] = void 0, sE(OO), OO
      }
      add(OO) {
        if (this.has(OO)) return !1;
        const yO = this.$refId++,
          EO = this[wO];
        return this.$items.set(yO, OO), EO.isStreamCollection ? void 0 !== EO.root && Jy(this, EO.root, yO) : EO.change(yO, LO.ADD), void 0 !== OO[wO] && OO[wO].setParent(this, EO.root, yO), yO
      }
      entries() {
        return this.$items.entries()
      }
      delete(OO) {
        const yO = this.$items.entries();
        let EO, kO;
        for (;
          (kO = yO.next()) && !kO.done;)
          if (OO === kO.value[1]) {
            EO = kO.value[0];
            break
          } if (void 0 === EO) return !1;
        const LO = this[wO];
        if (LO.isStreamCollection) {
          const OO = LO.root,
            yO = this.$items.get(EO);
          return void 0 !== OO && py(this, OO, this[dO], EO), void 0 !== yO?.[wO] && OO?.remove(yO[wO]), this.deletedItems[EO] = yO, this.$items.delete(EO)
        }
        return this.deletedItems[EO] = LO.delete(EO), this.$items.delete(EO)
      }
      clear() {
        const OO = this[wO];
        OO.discard(), this.$items.clear(), OO.operation(LO.CLEAR)
      } [RO]() {
        const OO = this[wO];
        if (OO.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((OO => OO?.[RO]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, OO.recycle(), this[dO] = void 0
      }
      has(OO) {
        const yO = this.$items.values();
        let EO, kO = !1;
        for (;
          (EO = yO.next()) && !EO.done;)
          if (OO === EO.value) {
            kO = !0;
            break
          } return kO
      }
      forEach(OO) {
        this.$items.forEach(((yO, EO, kO) => OO(yO, EO, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[wO].pause()
      }
      resumeTracking() {
        this[wO].resume()
      }
      untracked(OO) {
        return this[wO].untracked(OO)
      }
      get isTrackingPaused() {
        return this[wO].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(OO, yO) {}
      getIndex(OO) {
        return OO
      } [VO](OO) {
        return this.$items.get(OO)
      } [tO](OO) {
        this.$items.delete(OO)
      } [gO](OO, yO, EO) {
        let kO = null;
        if (this.$items.forEach(((LO, zO) => {
            OO.has(zO) ? EO(LO) : ((kO ??= []).push(zO), yO(LO, zO))
          })), null !== kO)
          for (let LO = 0; LO < kO.length; LO++) this[tO](kO[LO])
      } [UO]() {
        for (const OO in this.deletedItems) delete this.deletedItems[OO]
      }
      _dropView(OO) {
        oy(this, OO)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const OO = [];
        return this.forEach(((yO, EO) => {
          OO.push("function" === typeof yO.toJSON ? yO.toJSON() : yO)
        })), OO
      }
      clone(OO) {
        let yO;
        return OO ? yO = Object.assign(new nk, this) : (yO = new nk, this.forEach((OO => {
          OO[wO] ? yO.add(OO.clone()) : yO.add(OO)
        }))), yO
      }
    }
    Fy("set", {
      constructor: nk
    });
    class dk {
      [wO];
      [dO];
      [bO];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(OO) {
        (this._stream ??= Zy()).maxPerTick = OO
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(OO) {
        (this._stream ??= Zy()).priority = OO
      }
      static $isStream = !0;
      static[HO] = TE;
      static[QO] = AE;
      static COLLECTION_KIND = PE;
      static[hO](OO, yO, EO) {
        if (!EO) return !0;
        const kO = OO[VO](yO);
        return void 0 !== kO && EO.isVisible(kO[wO])
      }
      static is(OO) {
        return OO && void 0 !== OO.stream
      }
      constructor() {
        Object.defineProperty(this, wO, {
          value: new mE(this),
          enumerable: !1,
          writable: !0
        }), this[bO] = void 0
      }
      static initializeForDecoder() {
        const OO = Object.create(dk.prototype);
        return OO.$items = new Map, OO.$nextPosition = 0, OO._itemIndex = new Map, OO[bO] = void 0, sE(OO), OO
      }
      add(OO) {
        if (this._itemIndex.has(OO)) return -1;
        const yO = this.$nextPosition++;
        this.$items.set(yO, OO), this._itemIndex.set(OO, yO);
        const EO = this[wO].root;
        return void 0 !== OO[wO] && OO[wO].setParent(this, EO, yO), void 0 !== EO && Jy(this, EO, yO), yO
      }
      remove(OO) {
        const yO = this._itemIndex.get(OO);
        if (void 0 === yO) return !1;
        this._itemIndex.delete(OO), this.$items.delete(yO);
        const EO = this[wO].root;
        return void 0 !== EO && (py(this, EO, this[dO], yO), void 0 !== OO[wO] && EO.remove(OO[wO])), !0
      }
      has(OO) {
        return this._itemIndex.has(OO)
      }
      clear() {
        const OO = this[wO].root;
        if (void 0 !== OO) {
          ! function(OO, yO, EO) {
            const kO = OO._stream;
            if (void 0 !== kO) {
              kO.broadcastPending.clear();
              for (const OO of kO.sentBroadcast) kO.broadcastDeletes.add(OO);
              kO.sentBroadcast.clear(), yO.forEachActiveView((OO => {
                kO.pendingByView.get(OO.id)?.clear();
                const yO = kO.sentByView.get(OO.id);
                if (void 0 !== yO && yO.size > 0) {
                  let kO = OO.changes.get(EO);
                  void 0 === kO && (kO = new Map, OO.changes.set(EO, kO));
                  for (const OO of yO) kO.set(OO, LO.DELETE);
                  yO.clear()
                }
              }))
            }
          }(this, OO, this[dO]);
          for (const yO of this.$items.values()) void 0 !== yO[wO] && OO.remove(yO[wO])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(OO) {
        for (const [yO, EO] of this.$items) OO(EO, yO, this)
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
      setIndex(OO, yO) {}
      getIndex(OO) {
        return OO
      } [VO](OO) {
        return this.$items.get(OO)
      } [tO](OO) {
        const yO = this.$items.get(OO);
        void 0 !== yO && (this._itemIndex.delete(yO), this.$items.delete(OO))
      } [gO]() {} [UO]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const OO = [];
        return this.forEach((yO => {
          OO.push("function" === typeof yO?.toJSON ? yO.toJSON() : yO)
        })), OO
      }
      clone(OO) {
        if (OO) {
          return Object.assign(new dk, this)
        }
        const yO = new dk;
        return yO.maxPerTick = this.maxPerTick, this.forEach((OO => {
          yO.add("function" === typeof OO?.clone ? OO.clone() : OO)
        })), yO
      }
      _dropView(OO) {
        oy(this, OO)
      }
      _unregister() {}
    }
    Fy("stream", {
      constructor: dk
    });
    class Bk {
      [FO] = !0;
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
      constructor(OO) {
        this._type = OO
      }
      default (OO) {
        return this._default = OO, this._hasDefault = !0, this
      }
      view(OO) {
        return this._view = OO ?? -1, this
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
        const OO = this._type;
        if (OO && "object" === typeof OO && void 0 !== OO.array) throw new Error(Gy);
        return this._stream = !0, this
      }
      priority(OO) {
        return this._streamPriority = OO, this
      }
      deprecated() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = OO, this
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

    function Hk(OO) {
      return null != OO && !0 === OO[FO]
    }

    function Qk(OO) {
      return () => new Bk(OO)
    }

    function hk(OO) {
      if (Hk(OO)) {
        const yO = OO._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof yO?`use the type name instead: t.array("${yO}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return OO
    }

    function Vk(OO) {
      return new Bk({
        quantized: ly(OO)
      })
    }
    const tk = Object.freeze({
        string: Qk("string"),
        number: Qk("number"),
        boolean: Qk("boolean"),
        int8: Qk("int8"),
        uint8: Qk("uint8"),
        int16: Qk("int16"),
        uint16: Qk("uint16"),
        int32: Qk("int32"),
        uint32: Qk("uint32"),
        int64: Qk("int64"),
        uint64: Qk("uint64"),
        float32: Qk("float32"),
        float64: Qk("float64"),
        bigint64: Qk("bigint64"),
        biguint64: Qk("biguint64"),
        ref: OO => new Bk(OO),
        array: OO => new Bk({
          array: hk(OO)
        }),
        map: OO => new Bk({
          map: hk(OO)
        }),
        set: OO => new Bk({
          set: hk(OO)
        }),
        collection: OO => new Bk({
          collection: hk(OO)
        }),
        stream: OO => {
          const yO = new Bk({
            stream: hk(OO)
          });
          return yO._stream = !0, yO
        },
        quantized: Vk,
        angle: OO => Vk({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: OO?.bits ?? 16
        })
      }),
      gk = -1;

    function wk(OO) {
      return Ny.register(OO), OO
    }

    function bk() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gk;
      return function(yO, EO) {
        const kO = ry.initialize(yO.constructor);
        ry.setTag(kO, EO, OO)
      }
    }

    function Dk(OO, yO) {
      const EO = ry.initialize(OO.constructor);
      ry.setUnreliable(EO, yO)
    }

    function Uk(OO, yO) {
      const EO = ry.initialize(OO.constructor);
      ry.setPatchOnly(EO, yO)
    }

    function Rk(OO, yO) {
      const EO = ry.initialize(OO.constructor);
      ry.setFullStateOnly(EO, yO)
    }

    function Kk(OO, yO) {
      return function(EO, kO) {
        const LO = EO.constructor;
        if (!OO) throw new Error(`${LO.name}: @type() reference provided for "${kO}" is undefined. Make sure you don't have any circular dependencies.`);
        OO = Yy(OO, `${LO.name}.${kO}`), Ny.register(LO);
        const zO = Object.getPrototypeOf(LO)[Symbol.metadata],
          nO = ry.initialize(LO);
        let dO = nO[kO];
        if (void 0 !== nO[dO]) {
          if (nO[dO].deprecated) return;
          if (void 0 !== nO[dO].type) {
            const OO = new Error(`@colyseus/schema: Duplicate '${kO}' definition on '${LO.name}'.\nCheck @type() annotation`);
            throw new Error(`${OO.message} ${OO.stack.split("\n")[4].trim()}`)
          }
        } else dO = nO[vO] ?? (zO && zO[vO]) ?? -1, dO++;
        if (yO && yO.manual) ry.addField(nO, dO, kO, OO, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: yO,
            childType: EO
          } = Iy(OO);
          ry.addField(nO, dO, kO, OO, Fk(kO, dO, EO, yO))
        }
        nO[fO][kO] && Object.defineProperty(EO, kO, nO[fO][kO]), ("string" === typeof OO || Ty(OO)) && (nO[ZO] || Object.defineProperty(nO, ZO, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), nO[ZO][dO] = "string" === typeof OO ? yy[OO] : xy(OO.quantized))
      }
    }
    const ck = {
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

    function Fk(OO, yO, EO, kO) {
      let zO;
      return zO = kO ? function(OO, yO, EO, kO) {
        const zO = kO.constructor === Ek,
          nO = kO.constructor === Lk;
        return function(OO) {
          const kO = this[cO],
            dO = kO[yO];
          if (OO !== dO) {
            if (void 0 !== OO && null !== OO) {
              if (!zO || OO instanceof Ek)
                if (!nO || OO instanceof Lk) OO[bO] = EO;
                else {
                  const yO = new Lk;
                  if (yO[bO] = EO, OO instanceof Map) OO.forEach(((OO, EO) => yO.set(EO, OO)));
                  else
                    for (const EO in OO) yO.set(EO, OO[EO]);
                  OO = yO
                }
              else {
                const yO = new Ek;
                yO[bO] = EO, yO.push(...OO), OO = yO
              }
              const kO = this[wO],
                HO = this.constructor;
              void 0 !== dO && null !== dO && dO[wO] ? (kO.root?.remove(dO[wO]), HO[BO](kO, yO, LO.DELETE_AND_ADD)) : HO[BO](kO, yO, LO.ADD), OO[wO]?.setParent(this, kO.root, yO)
            } else void 0 !== dO && null !== dO && this[wO].delete(yO);
            kO[yO] = OO
          }
        }
      }(0, yO, EO, kO) : "string" === typeof EO ? function(OO, yO, EO) {
        const kO = ck[EO],
          zO = "string" === EO,
          nO = "boolean" === EO;
        return function(EO) {
          const dO = this[cO],
            HO = dO[yO];
          if (EO !== HO) {
            if (void 0 !== EO && null !== EO) {
              if (!nO && void 0 !== kO && typeof EO !== kO && (!zO || null !== EO)) {
                const yO = EO && EO.constructor ? ` (${EO.constructor.name})` : "";
                throw new SE(`a '${kO}' was expected, but '${JSON.stringify(EO)}'${yO} was provided in ${this.constructor.name}#${OO}`)
              }
              this.constructor[BO](this[wO], yO, LO.ADD)
            } else void 0 !== HO && null !== HO && this[wO].delete(yO);
            dO[yO] = EO
          }
        }
      }(OO, yO, EO) : Ty(EO) ? function(OO, yO, EO) {
        return function(kO) {
          const zO = this[cO],
            nO = zO[yO];
          if (void 0 !== kO && null !== kO) {
            if ("number" !== typeof kO) throw new SE(`a 'number' was expected, but '${JSON.stringify(kO)}' was provided in ${this.constructor.name}#${OO}`);
            if ((kO = qy(EO, uy(EO, kO))) === nO) return;
            this.constructor[BO](this[wO], yO, LO.ADD)
          } else {
            if (kO === nO) return;
            void 0 !== nO && null !== nO && this[wO].delete(yO)
          }
          zO[yO] = kO
        }
      }(OO, yO, EO.quantized) : function(OO, yO, EO) {
        return function(kO) {
          const zO = this[cO],
            nO = zO[yO];
          if (kO !== nO) {
            if (void 0 !== kO && null !== kO) {
              ME(kO, EO, this, OO);
              const zO = this[wO],
                dO = this.constructor;
              void 0 !== nO && null !== nO && nO[wO] ? (zO.root?.remove(nO[wO]), dO[BO](zO, yO, LO.DELETE_AND_ADD)) : dO[BO](zO, yO, LO.ADD), kO[wO]?.setParent(this, zO.root, yO)
            } else void 0 !== nO && null !== nO && this[wO].delete(yO);
            zO[yO] = kO
          }
        }
      }(OO, yO, EO), {
        get: function() {
          return this[cO][yO]
        },
        set: zO,
        enumerable: !0,
        configurable: !0
      }
    }

    function fk() {
      let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(yO, EO) {
        const kO = ry.initialize(yO.constructor);
        ry.setDeprecated(kO, EO), OO && (kO[fO] ??= {}, kO[fO][EO] = {
          get: function() {
            throw new Error(`${EO} is deprecated.`)
          },
          set: function(OO) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(yO, EO, kO[fO][EO]))
      }
    }
    let Gk = !1;

    function Zk(OO, yO, EO) {
      Gk || (Gk = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let kO in yO) Kk(yO[kO], EO)(OO.prototype, kO);
      return OO
    }

    function vk(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pk;
      if (null == OO || "object" !== typeof OO) throw new Error(`schema(): first argument must be a fields object (got ${typeof OO}).`);
      const kO = {},
        LO = {},
        zO = {},
        nO = {},
        dO = (OO, yO) => {
          if (yO.hasDefault)((OO, yO) => {
            "function" === typeof yO ? nO[OO] = yO : yO && "function" === typeof yO.clone ? nO[OO] = () => yO.clone() : zO[OO] = yO
          })(OO, yO.default);
          else if (!yO.optional) {
            const EO = function(OO) {
              if (OO && "object" === typeof OO) {
                if (void 0 !== OO.array) return () => new Ek;
                if (void 0 !== OO.map) return () => new Lk;
                if (void 0 !== OO.set) return () => new nk;
                if (void 0 !== OO.collection) return () => new zk;
                if (void 0 !== OO.stream) return () => new dk
              } else if ("function" === typeof OO && pk.is(OO) && (!OO.prototype.initialize || 0 === OO.prototype.initialize.length)) return () => new OO
            }(yO.type);
            EO && (nO[OO] = EO)
          }
        },
        BO = {},
        HO = [],
        QO = [],
        hO = {},
        VO = [],
        tO = [],
        gO = {},
        wO = [];
      for (const cO in OO) {
        const EO = OO[cO],
          zO = `schema(${yO?`'${yO}'`:""}): field '${cO}'`;
        if (Hk(EO)) {
          const OO = EO.toDefinition();
          if (OO.noSync) {
            if (void 0 !== OO.view || OO.unreliable || OO.patchOnly || OO.fullStateOnly || OO.stream) throw new Error(`${zO} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            dO(cO, OO);
            continue
          }
          if (OO.patchOnly && OO.fullStateOnly) throw new Error(`${zO} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const yO = Yy(OO.type, zO);
          if ("function" === typeof yO && !pk.is(yO)) throw new Error(`${zO} is a synced ref to non-Schema class '${yO.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          kO[cO] = yO, void 0 !== OO.view && (BO[cO] = OO.view), OO.unreliable && HO.push(cO), OO.patchOnly && QO.push(cO), OO.deprecated && (hO[cO] = OO.deprecatedThrows), OO.fullStateOnly && VO.push(cO), OO.stream && tO.push(cO), void 0 !== OO.streamPriority && (gO[cO] = OO.streamPriority), OO.optional && wO.push(cO), dO(cO, OO)
        } else {
          if ("function" !== typeof EO) throw new Error(`${zO} must be a t.* builder, Schema subclass, or method (got ${typeof EO}).`);
          pk.is(EO) ? (kO[cO] = EO, EO.prototype.initialize && 0 !== EO.prototype.initialize.length || (nO[cO] = () => new EO)) : LO[cO] = EO
        }
      }
      const bO = OO => {
          for (const yO in zO) OO[yO] = zO[yO];
          for (const yO in nO) OO[yO] = nO[yO]()
        },
        DO = () => {
          const OO = {};
          return bO(OO), OO
        },
        UO = "function" === typeof LO.initialize,
        RO = LO.initialize ?? EO._initialize,
        KO = class extends EO {
          constructor() {
            for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
            const LO = yO[0];
            void 0 === LO ? (super(), bO(this)) : super(Object.assign(DO(), UO ? (OO => {
              const yO = Object.keys(kO),
                EO = {};
              for (const kO in OO) yO.includes(kO) || (EO[kO] = OO[kO]);
              return EO
            })(LO) : LO)), RO && new.target === KO && RO.apply(this, yO)
          }
        };
      yO && Object.defineProperty(KO, "name", {
        value: yO
      }), ry.setFields(KO, kO), KO._getDefaultValues = DO, KO._initialize = RO, Object.assign(KO.prototype, LO);
      for (const cO in BO) bk(BO[cO])(KO.prototype, cO);
      for (const cO of HO) Dk(KO.prototype, cO);
      for (const cO of QO) Uk(KO.prototype, cO);
      for (const cO in hO) fk(hO[cO])(KO.prototype, cO);
      if (VO.length > 0 || tO.length > 0) {
        const OO = KO[Symbol.metadata];
        for (const yO of VO) ry.setFullStateOnly(OO, yO);
        for (const yO of tO) ry.setStream(OO, yO);
        for (const yO in gO) ry.setStreamPriority(OO, yO, gO[yO])
      }
      if (wO.length > 0) {
        const OO = KO[Symbol.metadata];
        for (const yO of wO) OO[OO[yO]].optional = !0
      }
      return KO.extend = (OO, yO) => vk(OO, yO, KO), KO
    }

    function Jk(OO) {
      const yO = OO[wO].root,
        EO = {
          ops: {},
          refs: []
        };
      let kO = yO.changes.next;
      for (; kO;) {
        const OO = kO.changeTree;
        void 0 !== OO ? (EO.refs.push(`refId#${OO.ref[dO]}`), OO.forEach(((OO, yO) => {
          if (OO < 0 || !yO) return;
          const kO = LO[yO];
          EO.ops[kO] || (EO.ops[kO] = 0), EO.ops[kO]++
        })), kO = kO.next) : kO = kO.next
      }
      return EO
    }
    class pk {
      static[HO] = iE;
      static[QO] = WE;
      [dO];
      [cO];
      static initialize(OO) {
        Object.defineProperty(OO, wO, {
          value: new mE(OO),
          enumerable: !1,
          writable: !0
        }), OO[cO] = []
      }
      static initializeForDecoder() {
        const OO = Object.create(this.prototype);
        return sE(OO), OO[cO] = [], OO
      }
      static reset(OO) {
        const yO = OO?.[wO];
        if (void 0 === yO || "function" !== typeof yO.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== yO.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${OO.constructor.name}) with multiple parents.`);
        OO[RO]()
      } [RO]() {
        const OO = this.constructor[Symbol.metadata],
          yO = OO?.[JO] ?? [],
          EO = this[cO];
        for (let kO = 0; kO < yO.length; kO++) {
          const OO = EO[yO[kO]];
          OO?.[RO]?.()
        }
        this[wO].recycle(), this[dO] = void 0
      }
      static is(OO) {
        const yO = OO[Symbol.metadata];
        return "object" === typeof yO && null !== yO
      }
      static isSchema(OO) {
        return "function" === typeof OO?.assign
      }
      static[BO](OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LO.ADD;
        OO.change(yO, EO)
      }
      static[hO](OO, yO, EO) {
        const kO = OO.constructor[Symbol.metadata],
          LO = kO[yO]?.tag;
        return void 0 === EO ? void 0 === LO : void 0 === LO || (LO === gk ? EO.isChangeTreeVisible(OO[wO]) : EO.hasTagOnTree(OO[wO], LO))
      }
      constructor(OO) {
        pk.initialize(this), OO && pk.assignProps(this, OO)
      }
      assign(OO) {
        return pk.assignProps(this, OO), this
      }
      static assignProps(OO, yO) {
        const EO = OO.constructor[Symbol.metadata];
        if (EO && void 0 !== EO[vO])
          for (let LO = 0; LO <= EO[vO]; LO++) {
            const kO = EO[LO];
            if (!kO) continue;
            const zO = yO[kO.name];
            void 0 !== zO && (OO[kO.name] = zO)
          }
        const kO = Object.keys(yO);
        for (let LO = 0; LO < kO.length; LO++) {
          const zO = kO[LO];
          EO && void 0 !== EO[zO] || (OO[zO] = yO[zO])
        }
      }
      restore(OO) {
        const yO = this.constructor[Symbol.metadata];
        for (const EO in yO) {
          const kO = yO[EO],
            LO = kO.name,
            zO = kO.type,
            nO = OO[LO];
          if (void 0 !== nO && null !== nO)
            if ("string" === typeof zO) this[LO] = nO;
            else if (pk.is(zO)) {
            const OO = new zO;
            OO.restore(nO), this[LO] = OO
          } else if ("object" === typeof zO) {
            const OO = Object.keys(zO)[0],
              yO = zO[OO];
            if ("map" === OO) {
              const OO = this[LO];
              for (const EO in nO)
                if (pk.is(yO)) {
                  const kO = new yO;
                  kO.restore(nO[EO]), OO.set(EO, kO)
                } else OO.set(EO, nO[EO])
            } else if ("array" === OO) {
              const OO = this[LO];
              for (let EO = 0; EO < nO.length; EO++)
                if (pk.is(yO)) {
                  const kO = new yO;
                  kO.restore(nO[EO]), OO.push(kO)
                } else OO.push(nO[EO])
            }
          }
        }
        return this
      }
      setDirty(OO, yO) {
        const EO = this.constructor[Symbol.metadata];
        this[wO].change(EO[EO[OO]].index, yO)
      }
      pauseTracking() {
        this[wO].pause()
      }
      resumeTracking() {
        this[wO].resume()
      }
      untracked(OO) {
        return this[wO].untracked(OO)
      }
      get isTrackingPaused() {
        return this[wO].paused
      }
      clone() {
        const OO = Object.create(this.constructor.prototype);
        pk.initialize(OO);
        const yO = this.constructor[Symbol.metadata];
        for (const EO in yO) {
          const kO = yO[EO].name;
          "object" === typeof this[kO] && "function" === typeof this[kO]?.clone ? OO[kO] = this[kO].clone() : OO[kO] = this[kO]
        }
        return OO
      }
      toJSON() {
        const OO = {},
          yO = this.constructor[Symbol.metadata];
        for (const EO in yO) {
          const kO = yO[EO],
            LO = kO.name;
          kO.deprecated || null === this[LO] || "undefined" === typeof this[LO] || (OO[LO] = "function" === typeof this[LO].toJSON ? this[LO].toJSON() : this[LO])
        }
        return OO
      }
      discardAllChanges() {
        this[wO].discardAll()
      } [VO](OO) {
        return this[this.constructor[Symbol.metadata][OO].name]
      } [tO](OO) {
        this[this.constructor[Symbol.metadata][OO].name] = void 0
      }
      static debugRefIds(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kO = arguments.length > 3 ? arguments[3] : void 0,
          LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const zO = yO ? ` - ${JSON.stringify(OO.toJSON())}` : "",
          nO = OO[wO],
          BO = OO[dO],
          HO = kO ? kO.root.refCount[BO] : nO.refCount,
          QO = HO > 1 ? ` [\xd7${HO}]` : "";
        let hO = `${function(OO){return new Array(OO).fill(0).map(((yO,EO)=>EO===OO-1?"\u2514\u2500 ":"   ")).join("")}(EO)}${LO}${OO.constructor.name} (refId: ${BO})${QO}${zO}\n`;
        return nO.forEachChild(((LO, zO) => {
          let nO = zO;
          "number" === typeof zO && OO.$indexes && (nO = OO.$indexes.get(zO) ?? zO);
          const dO = void 0 !== OO.forEach && void 0 !== nO ? `["${nO}"]: ` : "";
          hO += this.debugRefIds(LO.ref, yO, EO + 1, kO, dO)
        })), hO
      }
      static debugRefIdEncodingOrder(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const EO = [],
          kO = OO[wO];
        if ("changes" === yO) {
          let OO = kO.root.changes?.next;
          for (; OO;) OO.changeTree && EO.push(OO.changeTree.ref[dO]), OO = OO.next;
          return EO
        }
        const LO = "allFilteredChanges" === yO,
          zO = new Set,
          nO = OO => {
            zO.has(OO) || (zO.add(OO), OO.isFiltered === LO && EO.push(OO.ref[dO]), OO.forEachChild(((OO, yO) => nO(OO))))
          };
        return nO(kO), EO
      }
      static debugRefIdsFromDecoder(OO) {
        return this.debugRefIds(OO.state, !1, 0, OO)
      }
      static debugChanges(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const EO = OO[wO],
          kO = yO ? "allChanges" : "changes";
        let zO = `${OO.constructor.name} (${OO[dO]}) -> .${kO}:\n`;
        return yO ? EO.forEachLive((OO => {
          zO += `- [${OO}]: ADD (${JSON.stringify(EO.getValue(Number(OO),!0))})\n`
        })) : EO.forEach(((OO, yO) => {
          OO < 0 || !yO || (zO += `- [${OO}]: ${LO[yO]} (${JSON.stringify(EO.getValue(Number(OO),!1))})\n`)
        })), zO
      }
    }
    zO(pk);
    const mk = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class jk {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const OO = {};
        for (const yO in this.changeTrees) OO[yO] = this.changeTrees[yO].refCount;
        return OO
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
      enqueueFilterRefresh(OO) {
        this.types.hasFilters && (OO.flags & JE || (OO.flags |= JE, this.pendingFilterRefresh.push(OO)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(OO) {
        this._freeViewIds.push(OO)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(OO) {
        this.activeViews.set(OO.id, new WeakRef(OO))
      }
      unregisterView(OO) {
        this.activeViews.delete(OO.id);
        const yO = OO.id;
        for (const EO of this.streamTrees) EO._dropView(yO)
      }
      forEachActiveView(OO) {
        for (const [yO, EO] of this.activeViews) {
          const kO = EO.deref();
          if (void 0 !== kO) OO(kO);
          else {
            this.activeViews.delete(yO);
            for (const OO of this.streamTrees) OO._dropView(yO)
          }
        }
      }
      registerStream(OO) {
        this.streamTrees.add(OO)
      }
      unregisterStream(OO) {
        this.streamTrees.delete(OO)
      }
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = OO, this.nextUniqueId = yO
      }
      add(OO) {
        const yO = OO.ref;
        void 0 === yO[dO] && (mk.value = this.nextUniqueId++, Object.defineProperty(yO, dO, mk));
        const EO = yO[dO],
          kO = void 0 === this.changeTrees[EO];
        kO && (this.changeTrees[EO] = OO), OO.needsRestage && (OO.needsRestage = !1, OO.forEachLiveWithCtx(OO, EE));
        const LO = kO ? 0 : OO.refCount;
        return OO.refCount = LO + 1, LO > 0 && this.enqueueFilterRefresh(OO), kO
      }
      remove(OO) {
        const yO = OO.refCount - 1;
        if (yO <= 0) {
          if (OO.root = void 0, delete this.changeTrees[OO.ref[dO]], OO.isStreamCollection) {
            const yO = OO.ref;
            yO._unregister?.(), this.unregisterStream(yO)
          }
          this.removeFromQueue(OO), this.removeFromUnreliableQueue(OO), OO.refCount = 0, OO.needsRestage = !0, OO.forEachChild(((yO, EO) => {
            yO.removeParent(OO.ref) && (void 0 === yO.parentRef || yO.refCount > 0 ? this.remove(yO) : this.moveNextToParent(yO))
          }))
        } else OO.refCount = yO, this.enqueueFilterRefresh(OO), this.recursivelyMoveNextToParent(OO);
        return yO
      }
      recursivelyMoveNextToParent(OO) {
        this.moveNextToParent(OO), OO.forEachChild(((OO, yO) => this.recursivelyMoveNextToParent(OO)))
      }
      moveNextToParent(OO) {
        OO.changesNode && this._moveNextToParentInList(this.changes, OO, OO.changesNode, "changesNode"), OO.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, OO, OO.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(OO, yO, EO, kO) {
        const LO = yO.parent;
        if (!LO || !LO[wO]) return;
        const zO = LO[wO][kO];
        zO && zO !== EO && (EO.position > zO.position || (EO.prev ? EO.prev.next = EO.next : OO.next = EO.next, EO.next ? EO.next.prev = EO.prev : OO.tail = EO.prev, EO.prev = OO.tail, EO.next = void 0, OO.tail.next = EO, OO.tail = EO, EO.position = OO.nextPosition++))
      }
      enqueueChangeTree(OO) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO.changesNode) || (OO.changesNode = this._appendToList(this.changes, OO))
      }
      enqueueUnreliable(OO) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO.unreliableChangesNode) || (OO.unreliableChangesNode = this._appendToList(this.unreliableChanges, OO))
      }
      _appendToList(OO, yO) {
        const EO = this._nodePool;
        let kO;
        return EO.length > 0 ? (kO = EO.pop(), kO.changeTree = yO, kO.next = void 0, kO.prev = void 0) : kO = {
          changeTree: yO,
          next: void 0,
          prev: void 0,
          position: 0
        }, OO.next ? (kO.prev = OO.tail, OO.tail.next = kO, OO.tail = kO) : (OO.nextPosition = 0, OO.next = kO, OO.tail = kO), kO.position = OO.nextPosition++, kO
      }
      releaseNode(OO) {
        OO.changeTree = void 0, OO.prev = void 0, OO.next = void 0, this._nodePool.push(OO)
      }
      removeFromQueue(OO) {
        return this._removeNode(this.changes, OO, OO.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(OO) {
        return this._removeNode(this.unreliableChanges, OO, OO.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(OO, yO, EO, kO) {
        return !(!EO || EO.changeTree !== yO) && (EO.prev ? EO.prev.next = EO.next : OO.next = EO.next, EO.next ? EO.next.prev = EO.prev : OO.tail = EO.prev, yO[kO] = void 0, this.releaseNode(EO), !0)
      }
    }

    function sk(OO, yO) {
      if (-1 === yO || yO >= OO.length) return !1;
      const EO = OO.length - 1;
      for (let kO = yO; kO < EO; kO++) OO[kO] = OO[kO + 1];
      return OO.length = EO, !0
    }

    function ik(OO, yO, EO) {
      const kO = ~EO,
        LO = OO.changeTrees;
      for (const zO in LO) {
        const OO = LO[zO],
          EO = OO.visibleViews;
        void 0 !== EO && yO < EO.length && (EO[yO] &= kO);
        const nO = OO.subscribedViews;
        void 0 !== nO && yO < nO.length && (nO[yO] &= kO);
        const dO = OO.tagViews;
        void 0 !== dO && dO.forEach((OO => {
          yO < OO.length && (OO[yO] &= kO)
        }))
      }
    }
    const lk = new FinalizationRegistry((OO => {
      let {
        root: yO,
        id: EO,
        slot: kO,
        bit: LO
      } = OO;
      ik(yO, kO, LO), yO.activeViews.delete(EO);
      for (const zO of yO.streamTrees) zO._dropView(EO);
      yO.releaseViewId(EO)
    }));

    function Tk(OO) {
      if (void 0 === OO) return "undefined";
      if (null === OO) return "null";
      const yO = typeof OO;
      return "string" === yO ? JSON.stringify(OO.length > 30 ? `${OO.slice(0,30)}\u2026` : OO) : "object" !== yO && "function" !== yO ? `${yO} ${String(OO)}` : Array.isArray(OO) ? `Array(${OO.length})` : OO.constructor?.name ?? "Object"
    }
    class uk {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = OO, OO && (this.items = [])
      }
      _bindRoot(OO) {
        void 0 === this._root && (this._root = OO, this.id = OO.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), OO.registerView(this), lk.register(this, {
          root: OO,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), ik(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), lk.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(OO) {
        const yO = OO.visibleViews,
          EO = this._slot;
        return void 0 !== yO && EO < yO.length && 0 !== (yO[EO] & this._bit)
      }
      markVisible(OO) {
        const yO = this._slot;
        let EO = OO.visibleViews;
        for (void 0 === EO && (EO = OO.visibleViews = []); EO.length <= yO;) EO.push(0);
        EO[yO] |= this._bit
      }
      unmarkVisible(OO) {
        const yO = OO.visibleViews;
        if (void 0 === yO) return;
        const EO = this._slot;
        EO < yO.length && (yO[EO] &= ~this._bit)
      }
      isSubscribed(OO) {
        const yO = OO.subscribedViews,
          EO = this._slot;
        return void 0 !== yO && EO < yO.length && 0 !== (yO[EO] & this._bit)
      }
      _setSubscribed(OO) {
        const yO = this._slot;
        let EO = OO.subscribedViews;
        for (void 0 === EO && (EO = OO.subscribedViews = []); EO.length <= yO;) EO.push(0);
        EO[yO] |= this._bit
      }
      _clearSubscribed(OO) {
        const yO = OO.subscribedViews;
        if (void 0 === yO) return;
        const EO = this._slot;
        EO < yO.length && (yO[EO] &= ~this._bit)
      }
      hasTagOnTree(OO, yO) {
        const EO = OO.tagViews;
        if (void 0 === EO) return !1;
        const kO = this._slot,
          LO = this._bit;
        for (let zO = yO; 0 !== zO; zO &= zO - 1) {
          const OO = EO.get(zO & -zO);
          if (void 0 !== OO && kO < OO.length && 0 !== (OO[kO] & LO)) return !0
        }
        return !1
      }
      addTag(OO, yO) {
        if (yO === gk) return;
        let EO = OO.tagViews;
        void 0 === EO && (EO = OO.tagViews = new Map);
        const kO = this._slot,
          LO = this._bit;
        for (let zO = yO; zO > 0; zO &= zO - 1) {
          const OO = zO & -zO;
          let yO = EO.get(OO);
          for (void 0 === yO && (yO = [], EO.set(OO, yO)); yO.length <= kO;) yO.push(0);
          yO[kO] |= LO
        }
      }
      removeTag(OO, yO) {
        if (yO === gk) return;
        const EO = OO.tagViews;
        if (void 0 === EO) return;
        const kO = this._slot,
          LO = ~this._bit;
        for (let zO = yO; zO > 0; zO &= zO - 1) {
          const OO = EO.get(zO & -zO);
          void 0 !== OO && kO < OO.length && (OO[kO] &= LO)
        }
      }
      removeAllTagsOnTree(OO) {
        const yO = OO.tagViews;
        if (void 0 === yO) return;
        const EO = this._slot,
          kO = ~this._bit;
        yO.forEach((OO => {
          EO < OO.length && (OO[EO] &= kO)
        }))
      }
      add(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gk,
          EO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(OO, yO, EO, !1)
      }
      _addImmediate(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gk;
        this._add(OO, yO, !0, !0)
      }
      _add(OO, yO, EO, kO) {
        const zO = OO?.[wO];
        if (!zO) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${Tk(OO)}`), !1;
        const nO = zO.parent;
        if (!nO && 0 !== OO[dO]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${zO.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== zO.root && this._bindRoot(zO.root);
        const BO = nO?.[wO];
        if (!kO && BO?.isStreamCollection) return sy(nO, this.id, zO.parentIndex), !0;
        const HO = OO.constructor[Symbol.metadata],
          QO = this.isVisible(zO);
        if (!this.iterable || !EO || QO && -1 !== this.items.indexOf(OO) || this.items.push(OO), this.markVisible(zO), EO && nO && this.addParentOf(zO, yO), !kO && zO.isStreamCollection) return !0;
        if (yO === gk && zO.isNew) return this._markSubtreeVisible(zO, yO), !1;
        let hO = this.changes.get(OO[dO]);
        void 0 === hO && (hO = new Map, this.changes.set(OO[dO], hO));
        let VO = !1;
        const tO = zO.encDescriptor.tags;
        if (zO.forEachChild(((OO, EO) => {
            const kO = tO[EO];
            if (void 0 !== kO) {
              if (!(kO === gk || yO !== gk && 0 !== (kO & yO))) return
            }
            this.add(OO.ref, yO, !1) && (VO = !0)
          })), yO !== gk) {
          this.addTag(zO, yO);
          const OO = HO?.[mO];
          if (void 0 !== OO)
            for (let EO = yO; EO > 0; EO &= EO - 1) OO[EO & -EO]?.forEach((OO => {
              zO.getChange(OO) !== LO.DELETE && hO.set(OO, LO.ADD)
            }))
        }
        if ((yO === gk || !QO) && (!zO.isNew || VO))
          if (zO.isArray && "string" !== typeof zO.refTarget[bO]) zO.refTarget.items.length > 0 && (hO.set(-1, LO.ADD), VO = !0);
          else {
            const OO = zO.encDescriptor.tags;
            zO.forEachLive((EO => {
              const kO = OO[EO];
              (void 0 === kO || kO === gk || yO !== gk && 0 !== (kO & yO)) && (hO.set(EO, LO.ADD), VO = !0)
            }))
          } return VO
      }
      _markSubtreeVisible(OO, yO) {
        const EO = OO.encDescriptor.tags;
        OO.forEachChild(((OO, kO) => {
          const LO = EO[kO];
          if (void 0 !== LO) {
            if (!(LO === gk || yO !== gk && 0 !== (LO & yO))) return
          }
          OO.isNew ? (this.markVisible(OO), this._markSubtreeVisible(OO, yO)) : this._add(OO.ref, yO, !1, !1)
        }))
      }
      addParentOf(OO, yO) {
        const EO = OO.parent[wO],
          kO = OO.parentIndex;
        this.isVisible(EO) || this.markVisible(EO);
        const zO = EO.parent?.[wO];
        if (zO && this.addParentOf(EO, yO), EO.hasFilteredFields && EO.getChange(kO) !== LO.DELETE) {
          let zO = this.changes.get(EO.ref[dO]);
          void 0 === zO && (zO = new Map, this.changes.set(EO.ref[dO], zO));
          const nO = EO.encDescriptor.tags[kO];
          void 0 !== nO && nO !== gk && 0 !== (nO & yO) && this.addTag(EO, yO), zO.set(EO.isArray ? OO : kO, LO.ADD)
        }
      }
      _touchAncestorsOf(OO) {
        let yO = OO.parent?.[wO];
        if (void 0 === yO) return;
        const EO = [];
        for (; void 0 !== yO;) {
          if (yO.hasFilteredFields) {
            const OO = yO.ref[dO];
            if (this.changes.has(OO)) break;
            EO.push(yO)
          }
          yO = yO.parent?.[wO]
        }
        for (let kO = EO.length - 1; kO >= 0; kO--) this.changes.set(EO[kO].ref[dO], new Map)
      }
      remove(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gk,
          EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kO = OO?.[wO];
        if (!kO) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${Tk(OO)}`), this;
        const zO = kO.parent?.[wO];
        if (zO?.isStreamCollection) return this.unmarkVisible(kO), this.iterable && !EO && sk(this.items, this.items.indexOf(OO)),
          function(OO, yO, EO, kO, zO) {
            const nO = OO._stream;
            if (void 0 === nO) return !1;
            const dO = nO.pendingByView.get(yO);
            if (dO?.has(kO)) return dO.delete(kO), !1;
            const BO = nO.sentByView.get(yO);
            if (BO?.has(kO)) {
              BO.delete(kO);
              let OO = zO.get(EO);
              return void 0 === OO && (OO = new Map, zO.set(EO, OO)), OO.set(kO, LO.DELETE), !0
            }
          }(kO.parent, this.id, kO.parent[dO], kO.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(kO), this;
        if (kO.isStreamCollection) {
          this.unmarkVisible(kO), this.iterable && !EO && sk(this.items, this.items.indexOf(OO));
          const yO = kO.ref,
            zO = yO._stream;
          if (void 0 !== zO) {
            zO.pendingByView.get(this.id)?.clear();
            const OO = zO.sentByView.get(this.id);
            if (void 0 !== OO && OO.size > 0) {
              const EO = yO[dO];
              let kO = this.changes.get(EO);
              void 0 === kO && (kO = new Map, this.changes.set(EO, kO));
              for (const yO of OO) kO.set(yO, LO.DELETE);
              OO.clear()
            }
          }
          return this
        }
        this.unmarkVisible(kO), this.iterable && !EO && sk(this.items, this.items.indexOf(OO));
        const nO = kO.ref,
          BO = nO.constructor[Symbol.metadata],
          HO = nO[dO];
        this._touchAncestorsOf(kO);
        let QO = this.changes.get(HO);
        if (void 0 === QO && (QO = new Map, this.changes.set(HO, QO)), yO === gk) {
          const OO = kO.parent;
          if (OO && !ry.isValidInstance(OO) && kO.isFiltered) {
            const yO = zO.isArray ? kO : kO.parentIndex,
              EO = OO[dO];
            let nO = this.changes.get(EO);
            void 0 === nO ? (nO = new Map, this.changes.set(EO, nO)) : nO.get(yO) === LO.ADD && this._dropPendingEntries(kO), nO.set(yO, LO.DELETE), this._recursiveDeleteVisibleChangeTree(kO)
          } else BO?.[pO]?.forEach((OO => this._removeViewField(kO, QO, OO)))
        } else {
          const OO = BO?.[mO];
          if (void 0 !== OO)
            for (let EO = yO; EO > 0; EO &= EO - 1) OO[EO & -EO]?.forEach((OO => this._removeViewField(kO, QO, OO)))
        }
        return void 0 === yO ? this.removeAllTagsOnTree(kO) : this.removeTag(kO, yO), this
      }
      has(OO) {
        return this.isVisible(OO[wO])
      }
      hasTag(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gk;
        return this.hasTagOnTree(OO[wO], yO)
      }
      subscribe(OO, yO) {
        const EO = OO?.[wO];
        if (!EO) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${Tk(OO)}`), this;
        if (void 0 === this._root && void 0 !== EO.root && this._bindRoot(EO.root), void 0 !== yO)
          if (EO.isStreamCollection) {
            const EO = vy(OO);
            null === yO ? EO.priorityByView?.delete(this.id) : (EO.priorityByView ??= new Map).set(this.id, yO)
          } else {
            const yO = OO?.constructor?.name ?? "collection",
              kO = EO.parent;
            if (void 0 === kO) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${yO} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const OO = kO?.constructor?.[Symbol.metadata]?.[EO.parentIndex]?.name,
                LO = OO ? `${kO.constructor.name}#${OO}` : yO;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${LO} is a ${yO}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(EO)) return this;
        const kO = void 0 !== EO.parent && !this.isVisible(EO);
        if (kO ? (this.addParentOf(EO, gk), this._add(OO, gk, !1, !1)) : this.markVisible(EO), this._setSubscribed(EO), EO.isStreamCollection) {
          const yO = OO;
          EO.forEachChild(((OO, EO) => {
            sy(yO, this.id, EO)
          }))
        } else kO || EO.forEachChild((OO => {
          this.markVisible(OO)
        }));
        return this
      }
      unsubscribe(OO) {
        const yO = OO?.[wO];
        if (!yO) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${Tk(OO)}`), this;
        if (!this.isSubscribed(yO)) return this;
        this._clearSubscribed(yO);
        const EO = yO.ref[dO];
        if (yO.isStreamCollection) {
          const yO = OO._stream;
          if (void 0 !== yO) {
            yO.pendingByView.get(this.id)?.clear();
            const OO = yO.sentByView.get(this.id);
            if (void 0 !== OO && OO.size > 0) {
              let yO = this.changes.get(EO);
              void 0 === yO && (yO = new Map, this.changes.set(EO, yO));
              for (const EO of OO) yO.set(EO, LO.DELETE);
              OO.clear()
            }
          }
        } else {
          const OO = yO.isArray;
          let kO = this.changes.get(EO);
          yO.forEachChild(((yO, zO) => {
            void 0 === kO && (kO = new Map, this.changes.set(EO, kO)), kO.set(OO ? yO : zO, LO.DELETE), this.unmarkVisible(yO)
          }))
        }
        return this.unmarkVisible(yO), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let OO = 0, yO = this.items.length; OO < yO; OO++) this.remove(this.items[OO], gk, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(OO) {
        let yO = this.isVisible(OO);
        if (!yO && OO.isVisibilitySharedWithParent)
          if (this.isVisible(OO.parent[wO])) this.markVisible(OO), yO = !0;
          else
            for (let EO = OO.extraParents; void 0 !== EO; EO = EO.next) {
              const kO = EO.ref[wO];
              if (kO.isFiltered && this.isVisible(kO)) {
                this.markVisible(OO), yO = !0;
                break
              }
            }
        return yO
      }
      _recursiveDeleteVisibleChangeTree(OO) {
        OO.forEachChild((OO => {
          this.unmarkVisible(OO), this._recursiveDeleteVisibleChangeTree(OO)
        }))
      }
      _dropPendingEntries(OO) {
        this.changes.delete(OO.ref[dO]), OO.forEachChild((OO => this._dropPendingEntries(OO)))
      }
      _removeViewField(OO, yO, EO) {
        const kO = yO.get(EO) === LO.ADD;
        yO.set(EO, LO.DELETE);
        const zO = OO.ref[OO.encDescriptor.names[EO]],
          nO = zO?.[wO];
        nO && (this.unmarkVisible(nO), this._recursiveDeleteVisibleChangeTree(nO), kO && this._dropPendingEntries(nO))
      }
    }

    function qk(OO) {
      OO.structSwitchEmitted || (OO.shouldEmitSwitch && (OO.buffer[OO.it.offset++] = 255, yy.number(OO.buffer, OO.ref[dO], OO.it)), OO.structSwitchEmitted = !0)
    }

    function xk(OO, yO) {
      Yk(OO, yO, LO.ADD)
    }

    function Nk(OO, yO) {
      if (yO._fullSyncGen === OO.gen) return;
      yO._fullSyncGen = OO.gen;
      if (!OO.hasView || OO.view.isChangeTreeVisible(yO)) {
        const EO = yO.encDescriptor;
        OO.changeTree = yO, OO.ref = yO.ref, OO.encoder = EO.encoder, OO.filter = EO.filter, OO.metadata = EO.metadata, OO.treeIsFiltered = yO.isFiltered, OO.isSchema = EO.isSchema, OO.filterBitmask = EO.filterBitmask, OO.tags = EO.tags, OO.structSwitchEmitted = !1, OO.shouldEmitSwitch = OO.hasView || OO.it.offset > OO.initialOffset || yO !== OO.rootChangeTree, yO.isArray && yO.collDirty.size > 0 && (yO.flags |= 512), LE(yO, OO, xk)
      }
      DE(yO, OO, Ik)
    }

    function Ik(OO, yO, EO) {
      Nk(OO, yO)
    }

    function Yk(OO, yO, EO) {
      if (yO < 0) {
        if (OO.treeIsFiltered !== OO.emitFiltered) return;
        return qk(OO), void(OO.buffer[OO.it.offset++] = 255 & Math.abs(yO))
      }
      if ((OO.isSchema ? OO.treeIsFiltered || (yO < 32 ? 0 !== (OO.filterBitmask & 1 << yO) : void 0 !== OO.tags[yO]) : OO.treeIsFiltered) !== OO.emitFiltered) return;
      const kO = OO.isEncodeAll ? LO.ADD : EO;
      void 0 !== kO && (void 0 === OO.filter || OO.filter(OO.ref, yO, OO.view)) && (qk(OO), OO.encoder(OO.self, OO.buffer, OO.changeTree, yO, kO, OO.it, OO.isEncodeAll, OO.hasView, OO.metadata))
    }

    function Xk(OO, yO) {
      const EO = new Uint8Array(OO.length + yO.length);
      return EO.set(OO, 0), EO.set(yO, OO.length), EO
    }
    class ak {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(ak.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(OO, yO) {
        this.context = Ny.cache(OO.constructor), this.root = yO ?? new jk(this.context), this.setState(OO)
      }
      setState(OO) {
        this.state = OO, this.state[wO].setRoot(this.root)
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
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          yO = arguments.length > 1 ? arguments[1] : void 0,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OO.offset;
        return this._encodeChannel(OO, yO, EO, kO, !1)
      }
      encodeUnreliable() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          yO = arguments.length > 1 ? arguments[1] : void 0,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OO.offset;
        return this._encodeChannel(OO, yO, EO, kO, !0)
      }
      _encodeChannel(OO, yO, EO, kO, LO) {
        this.root.pendingFilterRefresh.length > 0 && nE(this.root);
        const zO = void 0 !== yO,
          nO = this.state[wO],
          dO = this._encodeCtx;
        dO.self = this, dO.buffer = EO, dO.it = OO, dO.view = yO, dO.isEncodeAll = !1, dO.hasView = zO, dO.emitFiltered = zO;
        let BO = LO ? this.root.unreliableChanges : this.root.changes;
        for (; BO = BO.next;) {
          const EO = BO.changeTree;
          if (zO && !yO.isChangeTreeVisible(EO)) continue;
          const HO = LO ? EO.unreliableRecorder : EO;
          if (!HO || !HO.has()) continue;
          const QO = EO.encDescriptor;
          dO.changeTree = EO, dO.ref = EO.ref, dO.encoder = QO.encoder, dO.filter = QO.filter, dO.metadata = QO.metadata, dO.treeIsFiltered = EO.isFiltered, dO.isSchema = QO.isSchema, dO.filterBitmask = QO.filterBitmask, dO.tags = QO.tags, dO.structSwitchEmitted = !1, dO.isRootTree = EO === nO, dO.shouldEmitSwitch = zO || OO.offset > kO || !dO.isRootTree, HO.forEachWithCtx(dO, Yk)
        }
        return LO || zO || !this._isStreamBroadcastMode || this._emitStreamBroadcast(EO, OO), OO.offset > EO.byteLength ? (EO = this._resizeBuffer(EO, OO.offset), OO.offset = kO, this._encodeChannel(OO, yO, EO, kO, LO)) : EO.subarray(0, OO.offset)
      }
      encodeFullSync(OO, yO, EO, kO) {
        let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : OO.offset;
        this.root.pendingFilterRefresh.length > 0 && nE(this.root);
        const zO = void 0 !== kO,
          nO = this.state[wO],
          dO = this._encodeCtx;
        return dO.self = this, dO.buffer = yO, dO.it = OO, dO.view = kO, dO.isEncodeAll = !0, dO.hasView = zO, dO.emitFiltered = EO, dO.gen = ++this._fullSyncGen, dO.initialOffset = LO, dO.rootChangeTree = nO, Nk(dO, nO), OO.offset > yO.byteLength ? (yO = this._resizeBuffer(yO, OO.offset), OO.offset = LO, this.encodeFullSync(OO, yO, EO, kO, LO)) : yO.subarray(0, OO.offset)
      }
      _resizeBuffer(OO, yO) {
        const EO = Math.ceil(yO / ak.BUFFER_SIZE) * ak.BUFFER_SIZE,
          kO = new Uint8Array(EO);
        return kO.set(OO), OO === this.sharedBuffer && (this.sharedBuffer = kO), kO
      }
      encodeAll() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(OO, yO, !1)
      }
      encodeAllView(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const LO = EO.offset;
        return kO = this.encodeFullSync(EO, kO, !0, OO, LO), Xk(kO.subarray(0, yO), kO.subarray(LO, EO.offset))
      }
      ensureCapacity(OO, yO) {
        if (yO + ak.BUFFER_SIZE <= OO.byteLength) return OO;
        const EO = Math.ceil((yO + ak.BUFFER_SIZE) / ak.BUFFER_SIZE) * ak.BUFFER_SIZE,
          kO = new Uint8Array(EO);
        return kO.set(OO.subarray(0, yO)), OO === this.sharedBuffer && (this.sharedBuffer = kO), kO
      }
      encodeView(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          zO = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const nO = EO.offset;
        this._emitStreamPriority(OO);
        for (const BO of OO.changes.keys()) {
          const yO = OO.changes.get(BO),
            zO = this.root.changeTrees[BO];
          if (void 0 === zO) {
            OO.changes.delete(BO);
            continue
          }
          if (0 === yO.size) continue;
          const nO = zO.encDescriptor,
            HO = nO.encoder,
            QO = nO.metadata,
            hO = zO.ref,
            tO = zO.refTarget;
          kO = this.ensureCapacity(kO, EO.offset), kO[EO.offset++] = 255, yy.number(kO, hO[dO], EO);
          for (const [BO, gO] of yO) {
            let yO;
            if (-1 === BO) {
              const OO = tO.tmpItems,
                yO = tO.deletedIndexes;
              for (let nO = 0; nO < OO.length; nO++) void 0 !== OO[nO] && !0 !== yO[nO] && HO(this, kO, zO, nO, LO.ADD, EO, !1, !0, QO);
              continue
            }
            if ("number" === typeof BO) yO = BO;
            else {
              const EO = BO.indexInParent(hO);
              if (void 0 === EO) continue;
              if (yO = EO, gO === LO.ADD && zO.getChange(yO) === LO.DELETE) {
                OO.changes.delete(BO.ref[dO]);
                continue
              }
            }
            HO(this, kO, zO, yO, void 0 !== tO[VO](yO) && gO || LO.DELETE, EO, !1, !0, QO)
          }
        }
        return OO.changes.clear(), kO = this.encode(EO, OO, kO), zO ? Xk(kO.subarray(0, yO), kO.subarray(nO, EO.offset)) : kO.subarray(nO, EO.offset)
      }
      encodeUnreliableView(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const LO = EO.offset;
        return kO = this.encodeUnreliable(EO, OO, kO, LO), Xk(kO.subarray(0, yO), kO.subarray(LO, EO.offset))
      }
      _emitStreamBroadcast(OO, yO) {
        const EO = this.root.streamTrees;
        for (const kO of EO) {
          const EO = kO,
            zO = EO[wO],
            nO = EO[dO];
          if (void 0 === nO) continue;
          const BO = EO._stream,
            HO = BO.broadcastDeletes,
            QO = BO.broadcastPending,
            hO = BO.sentBroadcast,
            tO = HO.size > 0,
            gO = QO.size > 0,
            bO = zO.encDescriptor,
            DO = bO.encoder,
            UO = bO.metadata;
          if (tO || gO) {
            if (OO[yO.offset++] = 255, yy.number(OO, nO, yO), tO) {
              for (const EO of HO) DO(this, OO, zO, EO, LO.DELETE, yO, !1, !1, UO);
              HO.clear()
            }
            const kO = BO.maxPerTick,
              gO = [];
            let bO = 0;
            const RO = [];
            for (const nO of QO) {
              if (bO >= kO) break;
              const dO = EO[VO](nO);
              void 0 !== dO ? (DO(this, OO, zO, nO, LO.ADD, yO, !1, !1, UO), hO.add(nO), gO.push(dO), RO.push(nO), bO++) : RO.push(nO)
            }
            for (const OO of RO) QO.delete(OO);
            for (const EO of gO) {
              const kO = EO[wO];
              if (void 0 === kO) continue;
              const zO = EO[dO];
              if (void 0 === zO) continue;
              OO[yO.offset++] = 255, yy.number(OO, zO, yO);
              const nO = kO.encDescriptor,
                BO = nO.encoder,
                HO = nO.metadata;
              kO.forEachLive((EO => {
                ry.hasUnreliableAtIndex(HO, EO) || BO(this, OO, kO, EO, LO.ADD, yO, !1, !1, HO)
              }))
            }
          }
          for (const kO of hO) {
            const LO = EO[VO](kO);
            if (void 0 === LO) continue;
            const zO = LO[wO];
            if (void 0 === zO || !zO.has()) continue;
            const nO = LO[dO];
            if (void 0 === nO) continue;
            OO[yO.offset++] = 255, yy.number(OO, nO, yO);
            const BO = zO.encDescriptor,
              HO = BO.encoder,
              QO = BO.metadata;
            zO.forEach(((EO, kO) => {
              EO < 0 || ry.hasUnreliableAtIndex(QO, EO) || HO(this, OO, zO, EO, kO, yO, !1, !1, QO)
            }))
          }
        }
      }
      _emitStreamPriority(OO) {
        const yO = this.root.streamTrees;
        if (0 === yO.size) return;
        const EO = OO.id;
        for (const kO of yO) {
          const yO = kO,
            zO = yO._stream,
            nO = zO.pendingByView.get(EO);
          if (void 0 === nO || 0 === nO.size) continue;
          const BO = zO.priorityByView?.get(EO),
            HO = void 0 !== BO,
            QO = zO.priority,
            hO = zO.maxPerTick,
            tO = [],
            gO = [];
          if (HO || void 0 !== QO) {
            const EO = [],
              kO = [];
            let LO = 0;
            for (const zO of nO) {
              const nO = yO[VO](zO);
              if (void 0 === nO) {
                gO.push(zO);
                continue
              }
              const dO = HO ? BO(nO) : QO(OO, nO);
              if (LO < hO) {
                let OO = LO++;
                for (; OO > 0 && kO[OO - 1] < dO;) kO[OO] = kO[OO - 1], EO[OO] = EO[OO - 1], OO--;
                kO[OO] = dO, EO[OO] = zO
              } else if (dO > kO[hO - 1]) {
                let OO = hO - 1;
                for (; OO > 0 && kO[OO - 1] < dO;) kO[OO] = kO[OO - 1], EO[OO] = EO[OO - 1], OO--;
                kO[OO] = dO, EO[OO] = zO
              }
            }
            for (let OO = 0; OO < LO; OO++) tO.push(EO[OO])
          } else
            for (const OO of nO) {
              if (tO.length >= hO) break;
              tO.push(OO)
            }
          for (const OO of gO) nO.delete(OO);
          const bO = tO.length;
          let DO = zO.sentByView.get(EO);
          void 0 === DO && (DO = new Set, zO.sentByView.set(EO, DO));
          for (let EO = 0; EO < bO; EO++) {
            const kO = tO[EO],
              zO = yO[VO](kO);
            if (void 0 === zO) {
              nO.delete(kO);
              continue
            }
            OO._addImmediate(zO);
            const BO = zO[wO];
            if (void 0 !== BO) {
              const yO = zO[dO];
              let EO = OO.changes.get(yO);
              void 0 === EO && (EO = new Map, OO.changes.set(yO, EO));
              const kO = BO.metadata;
              BO.forEachLive((OO => {
                ry.hasUnreliableAtIndex(kO, OO) || EO.set(OO, LO.ADD)
              }))
            }
            nO.delete(kO), DO.add(kO)
          }
        }
      }
      discardChanges() {
        const OO = this.root.changes;
        let yO = OO.next;
        const EO = this.root;
        for (; yO;) {
          const OO = yO.next;
          yO.changeTree.endEncode(), EO.releaseNode(yO), yO = OO
        }
        OO.next = void 0, OO.tail = void 0
      }
      discardUnreliableChanges() {
        const OO = this.root.unreliableChanges;
        let yO = OO.next;
        const EO = this.root;
        for (; yO;) {
          const OO = yO.next;
          yO.changeTree.endEncodeUnreliable(), EO.releaseNode(yO), yO = OO
        }
        OO.next = void 0, OO.tail = void 0
      }
      tryEncodeTypeId(OO, yO, EO, kO) {
        const LO = this.context.getTypeId(yO),
          zO = this.context.getTypeId(EO);
        void 0 !== zO ? LO !== zO && (OO[kO.offset++] = 213, yy.number(OO, zO, kO)) : console.warn(`@colyseus/schema WARNING: Class "${EO.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const OO = this.root;
        if (0 === OO.streamTrees.size) return !1;
        const yO = 0 === OO.activeViews.size;
        for (const EO of OO.streamTrees)
          if (yO ? jy(EO) : my(EO, OO)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class Ck extends Error {
      constructor(OO) {
        super(OO), this.name = "DecodingWarning"
      }
    }
    const Pk = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class rk {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(OO, yO) {
        let EO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(OO, yO), void 0 === yO[dO] ? (Pk.value = OO, Object.defineProperty(yO, dO, Pk)) : yO[dO] !== OO && (yO[dO] = OO), EO && (this.refCount[OO] = (this.refCount[OO] || 0) + 1), this.deletedRefs.has(OO) && this.deletedRefs.delete(OO)
      }
      removeRef(OO) {
        const yO = this.refCount[OO];
        if (void 0 !== yO)
          if (0 !== yO)(this.refCount[OO] = yO - 1) <= 0 && this.deletedRefs.add(OO);
          else try {
            const yO = this.refs.get(OO);
            throw new Ck(`trying to remove refId '${OO}' with 0 refCount (${yO.constructor.name}: ${JSON.stringify(yO)})`)
          } catch (nL) {
            console.warn(nL)
          } else try {
            throw new Ck("trying to remove refId that doesn't exist: " + OO)
          } catch (nL) {
            console.warn(nL)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((OO => {
          if (this.refCount[OO] > 0) return;
          const yO = this.refs.get(OO),
            EO = yO.constructor[Symbol.metadata];
          if (null != EO)
            for (const kO in EO) {
              const OO = yO[EO[kO].name];
              if ("object" === typeof OO && OO) {
                const yO = OO[dO];
                void 0 === yO || this.deletedRefs.has(yO) || this.removeRef(yO)
              }
            } else "function" === typeof yO[bO] && Array.from(yO.values()).forEach((OO => {
              const yO = OO[dO];
              void 0 === yO || this.deletedRefs.has(yO) || this.removeRef(yO)
            }));
          this.refs.delete(OO), delete this.refCount[OO], delete this.callbacks[OO]
        })), this.deletedRefs.clear()
      }
      addCallback(OO, yO, EO) {
        if (void 0 === OO) {
          const OO = "number" === typeof yO ? LO[yO] : yO;
          throw new Error(`Can't addCallback on '${OO}' (refId is undefined)`)
        }
        return this.callbacks[OO] || (this.callbacks[OO] = {}), this.callbacks[OO][yO] || (this.callbacks[OO][yO] = []), this.callbacks[OO][yO].push(EO), () => this.removeCallback(OO, yO, EO)
      }
      removeCallback(OO, yO, EO) {
        const kO = this.callbacks?.[OO]?.[yO]?.indexOf(EO);
        void 0 !== kO && -1 !== kO && sk(this.callbacks[OO][yO], kO)
      }
    }
    class Wk {
      context;
      state;
      root;
      currentRefId = 0;
      Bx;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(OO, yO) {
        this.setState(OO), this.context = yO || new Ny(OO.constructor)
      }
      setState(OO) {
        this.state = OO, this.root = new rk, this.root.addRef(0, OO)
      }
      decode(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const LO = void 0 !== this.Bx ? [] : null,
          zO = this.root,
          nO = OO.byteLength;
        let dO = EO.constructor[QO];
        for (this.currentRefId = 0; yO.offset < nO;) {
          if (OO[yO.offset] == kO) {
            yO.offset++, EO[KO]?.();
            const kO = Ry.number(OO, yO),
              LO = zO.refs.get(kO);
            LO ? (EO = LO, dO = EO.constructor[QO], this.currentRefId = kO) : (console.error(`"refId" not found: ${kO}`, {
              previousRef: EO,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(OO, yO, nO));
            continue
          } - 1 !== dO(this, OO, yO, EO, LO) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(OO, yO, nO))
        }
        return EO[KO]?.(), null !== this.resyncVisited && function(OO, yO) {
          OO.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : NE(OO, OO.state, new Set, yO)
        }(this, LO), null !== LO && this.Bx?.(LO), zO.garbageCollectDeletedRefs(), LO
      }
      decodeResync(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(OO, yO)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(OO, yO, EO) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const LO = {
          offset: yO.offset
        };
        for (; yO.offset < EO && (OO[yO.offset] !== kO || (LO.offset = yO.offset + 1, !this.root.refs.has(Ry.number(OO, LO))));) yO.offset++
      }
      getInstanceType(OO, yO, EO) {
        let kO;
        if (213 === OO[yO.offset]) {
          yO.offset++;
          const EO = Ry.number(OO, yO);
          kO = this.context.get(EO)
        }
        return kO || EO
      }
      createInstanceOfType(OO) {
        return OO.initializeForDecoder()
      }
      removeChildRefs(OO, yO) {
        const EO = "string" !== typeof OO[bO],
          kO = OO[dO];
        OO.forEach(((zO, nO) => {
          yO?.push({
            ref: OO,
            refId: kO,
            op: LO.DELETE,
            field: nO,
            value: void 0,
            previousValue: zO
          }), EO && this.root.removeRef(zO[dO])
        }))
      }
    }
    const Ak = vk({
        min: tk.float64(),
        max: tk.float64(),
        bits: tk.uint8(),
        mode: tk.uint8()
      }, "QuantizedDescriptor"),
      ek = vk({
        name: tk.string(),
        type: tk.string(),
        referencedType: tk.number(),
        childPrimitive: tk.string(),
        quantized: tk.ref(Ak).optional()
      }, "ReflectionField"),
      Sk = vk({
        id: tk.number(),
        extendsId: tk.number(),
        fields: tk.array(ek)
      }, "ReflectionType"),
      Mk = vk({
        types: tk.array(Sk),
        rootType: tk.number()
      }, "Reflection");

    function OL(OO) {
      const yO = OO.root,
        EO = yO.callbacks,
        kO = new WeakMap;
      let zO;

      function nO(OO, EO) {
        let HO = EO.instance?.constructor[Symbol.metadata] || OO,
          QO = EO.instance && "function" === typeof EO.instance.forEach || OO && !pk.is(OO);
        if (HO && !QO) {
          const OO = function(OO, LO, nO, BO) {
            return BO && void 0 !== EO.instance[LO] && !kO.has(zO) && nO(EO.instance[LO], void 0), yO.addCallback(OO[dO], LO, nO)
          };
          return new Proxy({
            listen: function(yO, LO) {
              let nO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (EO.instance) return OO(EO.instance, yO, LO, nO);
              {
                let dO = () => {};
                return EO.onInstanceAvailable(((EO, BO) => {
                  dO = OO(EO, yO, LO, nO && BO && !kO.has(zO))
                })), () => dO()
              }
            },
            onChange: function(OO) {
              return yO.addCallback(EO.instance[dO], LO.REPLACE, OO)
            },
            bindTo: function(OO, kO) {
              return kO || (kO = Object.keys(HO).map((OO => HO[OO].name))), yO.addCallback(EO.instance[dO], LO.REPLACE, (() => {
                kO.forEach((yO => OO[yO] = EO.instance[yO]))
              }))
            }
          }, {
            get(OO, yO) {
              const kO = HO[HO[yO]];
              if (kO) {
                const OO = EO.instance?.[yO],
                  LO = kO => {
                    const LO = BO(EO.instance).listen(yO, ((OO, yO) => {
                      kO(OO, !1), LO?.()
                    }), !1);
                    void 0 !== OO?.[dO] && kO(OO, !0)
                  };
                return nO(kO.type, {
                  instance: void 0 !== OO?.[dO] && OO,
                  parentInstance: EO.instance,
                  onInstanceAvailable: LO
                })
              }
              return OO[yO]
            },
            has: (OO, yO) => void 0 !== HO[yO],
            set(OO, yO, EO) {
              throw new Error("not allowed")
            },
            deleteProperty(OO, yO) {
              throw new Error("not allowed")
            }
          })
        } {
          const OO = function(OO, EO, nO) {
              return nO && OO.forEach(((OO, yO) => EO(OO, yO))), yO.addCallback(OO[dO], LO.ADD, ((OO, yO) => {
                kO.set(EO, !0), zO = EO, EO(OO, yO), kO.delete(EO), zO = void 0
              }))
            },
            nO = function(OO, EO) {
              return yO.addCallback(OO[dO], LO.DELETE, EO)
            },
            BO = function(OO, EO) {
              return yO.addCallback(OO[dO], LO.REPLACE, EO)
            };
          return new Proxy({
            lG: function(yO) {
              let LO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (EO.instance) return OO(EO.instance, yO, LO && !kO.has(zO));
              if (EO.onInstanceAvailable) {
                let nO = () => {};
                return EO.onInstanceAvailable(((EO, dO) => {
                  nO = OO(EO, yO, LO && dO && !kO.has(zO))
                })), () => nO()
              }
            },
            pT: function(OO) {
              if (EO.instance) return nO(EO.instance, OO);
              if (EO.onInstanceAvailable) {
                let yO = () => {};
                return EO.onInstanceAvailable((EO => {
                  yO = nO(EO, OO)
                })), () => yO()
              }
            },
            onChange: function(OO) {
              if (EO.instance) return BO(EO.instance, OO);
              if (EO.onInstanceAvailable) {
                let yO = () => {};
                return EO.onInstanceAvailable((EO => {
                  yO = BO(EO, OO)
                })), () => yO()
              }
            }
          }, {
            get(OO, yO) {
              if (!OO[yO]) throw new Error(`Can't access '${yO}' through callback proxy. access the instance directly.`);
              return OO[yO]
            },
            has: (OO, yO) => void 0 !== OO[yO],
            set(OO, yO, EO) {
              throw new Error("not allowed")
            },
            deleteProperty(OO, yO) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function BO(OO) {
        return nO(void 0, {
          instance: OO
        })
      }
      return OO.Bx = function(OO) {
        const yO = new Set;
        for (let kO = 0, zO = OO.length; kO < zO; kO++) {
          const zO = OO[kO],
            nO = zO.refId,
            BO = zO.ref,
            HO = EO[nO];
          if (HO) {
            if ((zO.op & LO.DELETE) === LO.DELETE && pk.isSchema(zO.previousValue)) {
              const OO = EO[zO.previousValue[dO]]?.[LO.DELETE];
              for (let yO = OO?.length - 1; yO >= 0; yO--) OO[yO]()
            }
            if (pk.isSchema(BO)) {
              if (!yO.has(nO)) {
                const OO = HO?.[LO.REPLACE];
                for (let yO = OO?.length - 1; yO >= 0; yO--) OO[yO]()
              }
              if (HO.hasOwnProperty(zO.field)) {
                const OO = HO[zO.field];
                for (let yO = OO?.length - 1; yO >= 0; yO--) OO[yO](zO.value, zO.previousValue)
              }
            } else {
              if ((zO.op & LO.DELETE) === LO.DELETE) {
                if (void 0 !== zO.previousValue) {
                  const OO = HO[LO.DELETE];
                  for (let yO = OO?.length - 1; yO >= 0; yO--) OO[yO](zO.previousValue, zO.dynamicIndex ?? zO.field)
                }
                if ((zO.op & LO.ADD) === LO.ADD) {
                  const OO = HO[LO.ADD];
                  for (let yO = OO?.length - 1; yO >= 0; yO--) OO[yO](zO.value, zO.dynamicIndex ?? zO.field)
                }
              } else if ((zO.op & LO.ADD) === LO.ADD && zO.previousValue !== zO.value) {
                const OO = HO[LO.ADD];
                for (let yO = OO?.length - 1; yO >= 0; yO--) OO[yO](zO.value, zO.dynamicIndex ?? zO.field)
              }
              if (zO.value !== zO.previousValue && (void 0 !== zO.value || void 0 !== zO.previousValue)) {
                const OO = HO[LO.REPLACE];
                for (let yO = OO?.length - 1; yO >= 0; yO--) OO[yO](zO.value, zO.dynamicIndex ?? zO.field)
              }
            }
            yO.add(nO)
          }
        }
      }, BO
    }

    function yL(OO, yO) {
      OO.Bx = yO
    }
    Mk.encode = function(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const EO = OO.context,
        kO = new Mk,
        LO = new ak(kO),
        zO = EO.schemas.get(OO.state.constructor);
      zO > 0 && (kO.rootType = zO);
      const nO = new Set,
        dO = {},
        BO = OO => {
          if (void 0 === OO.extendsId || nO.has(OO.extendsId)) {
            nO.add(OO.id), kO.types.push(OO);
            const yO = dO[OO.id];
            void 0 !== yO && (delete dO[OO.id], yO.forEach((OO => BO(OO))))
          } else void 0 === dO[OO.extendsId] && (dO[OO.extendsId] = []), dO[OO.extendsId].push(OO)
        };
      EO.schemas.forEach(((OO, yO) => {
        const kO = new Sk;
        kO.id = Number(OO);
        const LO = Object.getPrototypeOf(yO);
        LO !== pk && (kO.extendsId = EO.schemas.get(LO));
        const zO = yO[Symbol.metadata];
        if (zO !== LO[Symbol.metadata]) {
          const OO = zO[vO] ?? -1;
          for (let yO = 0; yO <= OO; yO++) {
            const OO = zO[yO];
            if (void 0 === OO) continue;
            const LO = OO.name;
            if (!Object.prototype.hasOwnProperty.call(zO, LO)) continue;
            const nO = new ek;
            let dO;
            if (nO.name = LO, "string" === typeof OO.type) dO = OO.type;
            else if (Ty(OO.type)) {
              const yO = OO.type.quantized;
              dO = "quantized";
              const EO = new Ak;
              EO.min = yO.min, EO.max = yO.max, EO.bits = yO.bits, EO.mode = yO.wrap ? 1 : 0, nO.quantized = EO
            } else {
              let yO;
              pk.is(OO.type) ? (dO = "ref", yO = OO.type) : (dO = Object.keys(OO.type)[0], "string" === typeof OO.type[dO] ? nO.childPrimitive = OO.type[dO] : yO = OO.type[dO]), nO.referencedType = yO ? EO.getTypeId(yO) : -1
            }
            nO.type = dO, kO.fields.push(nO)
          }
        }
        BO(kO)
      }));
      for (const HO in dO) dO[HO].forEach((OO => kO.types.push(OO)));
      return LO.encodeAll(yO).slice(0, yO.offset)
    }, Mk.decode = function(OO, yO) {
      const EO = new Mk;
      new Wk(EO).decode(OO, yO);
      const kO = new Ny;
      EO.types.forEach((OO => {
        const yO = kO.get(OO.extendsId) ?? pk,
          EO = class extends yO {};
        Ny.register(EO), kO.add(EO, OO.id)
      }), {});
      EO.types.forEach((OO => {
        const yO = kO.get(OO.id),
          LO = ry.initialize(yO),
          zO = [];
        let nO = OO;
        do {
          zO.push(nO), nO = EO.types.find((OO => OO.id === nO.extendsId))
        } while (nO);
        let dO = 0;
        zO.reverse().forEach((OO => {
          ((OO, yO, EO) => {
            yO.fields.forEach(((yO, LO) => {
              const zO = EO + LO;
              if (void 0 !== yO.quantized) {
                const EO = yO.quantized;
                ry.addField(OO, zO, yO.name, {
                  quantized: ly({
                    min: EO.min,
                    max: EO.max,
                    bits: EO.bits,
                    mode: 1 === EO.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== yO.referencedType) {
                const EO = yO.type,
                  LO = kO.get(yO.referencedType) ?? yO.childPrimitive;
                "ref" === EO ? ry.addField(OO, zO, yO.name, LO) : ry.addField(OO, zO, yO.name, {
                  [EO]: LO
                })
              } else ry.addField(OO, zO, yO.name, yO.type)
            }))
          })(LO, OO, dO), dO += OO.fields.length
        }))
      }));
      const LO = new(kO.get(EO.rootType || 0));
      return new Wk(LO, kO)
    }, Mk.makeEncodable = function(OO) {
      const yO = OO[Symbol.metadata];
      if (!yO) return OO;
      const EO = yO[vO];
      if (void 0 === EO) return OO;
      for (let kO = 0; kO <= EO; kO++) {
        const EO = yO[kO];
        EO && ry.defineField(OO, yO, kO, EO.name, EO.type)
      }
      return Object.prototype.hasOwnProperty.call(OO, GO) && delete OO[GO], OO
    };
    class EL {
      Uh;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(OO) {
        this.Uh = OO, this.Uh.Bx = this.Bx.bind(this)
      }
      get callbacks() {
        return this.Uh.root.callbacks
      }
      get state() {
        return this.Uh.state
      }
      addCallback(OO, yO, EO) {
        return this.Uh.root.addCallback(OO, yO, EO)
      }
      addCallbackOrWaitCollectionAvailable(OO, yO, EO, kO) {
        let zO = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          nO = () => {};
        const BO = () => nO(),
          HO = OO[yO];
        if (HO && void 0 !== HO[dO]) return zO = zO && !1 === this.isTriggering, EO === LO.ADD && zO && HO.forEach(((OO, yO) => {
          kO(OO, yO)
        })), this.addCallback(HO[dO], EO, kO);
        {
          let LO;
          return LO = this.addCallback(OO[dO], yO, ((OO, yO) => {
            null !== OO && void 0 !== OO && (LO(), nO = this.addCallback(OO[dO], EO, kO))
          })), nO = LO, BO
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(OO, yO, EO) {
        let kO = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        kO = kO && !1 === this.isTriggering;
        const LO = OO[yO];
        return kO && null !== LO && void 0 !== LO && EO(LO, void 0), this.addCallback(OO[dO], yO, EO)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const OO = arguments.length <= 0 ? void 0 : arguments[0],
            yO = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(OO[dO], LO.REPLACE, yO)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], LO.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], LO.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      lG() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], LO.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], LO.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      pT() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], LO.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], LO.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(OO, yO, EO) {
        let kO = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const zO = OO.constructor[Symbol.metadata];
        EO || (EO = Object.keys(zO).filter((OO => !isNaN(Number(OO)))).map((OO => zO[OO].name)));
        const nO = () => {
          for (const kO of EO) {
            const EO = OO[kO];
            void 0 !== EO && (yO[kO] = EO)
          }
        };
        return kO && nO(), this.addCallback(OO[dO], LO.REPLACE, nO)
      }
      Bx(OO) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let yO = 0, EO = OO.length; yO < EO; yO++) {
          const EO = OO[yO],
            kO = EO.refId,
            zO = EO.ref,
            nO = this.callbacks[kO];
          if (nO) {
            if ((EO.op & LO.DELETE) === LO.DELETE && pk.isSchema(EO.previousValue)) {
              const OO = EO.previousValue[dO],
                yO = this.callbacks[OO]?.[LO.DELETE];
              if (yO)
                for (let EO = yO.length - 1; EO >= 0; EO--) try {
                  yO[EO]()
                } catch (nL) {
                  console.error(nL)
                }
            }
            if (pk.isSchema(zO)) {
              if (!this.uniqueRefIds.has(kO)) {
                const OO = nO[LO.REPLACE];
                if (OO)
                  for (let yO = OO.length - 1; yO >= 0; yO--) try {
                    OO[yO]()
                  } catch (nL) {
                    console.error(nL)
                  }
              }
              const OO = nO[EO.field];
              if (OO)
                for (let yO = OO.length - 1; yO >= 0; yO--) try {
                  OO[yO](EO.value, EO.previousValue)
                } catch (nL) {
                  console.error(nL)
                }
            } else {
              const OO = EO.dynamicIndex ?? EO.field;
              if ((EO.op & LO.DELETE) === LO.DELETE) {
                if (void 0 !== EO.previousValue) {
                  const yO = nO[LO.DELETE];
                  if (yO)
                    for (let kO = yO.length - 1; kO >= 0; kO--) try {
                      yO[kO](EO.previousValue, OO)
                    } catch (nL) {
                      console.error(nL)
                    }
                }
                if ((EO.op & LO.ADD) === LO.ADD) {
                  const yO = nO[LO.ADD];
                  if (yO)
                    for (let kO = yO.length - 1; kO >= 0; kO--) try {
                      yO[kO](EO.value, OO)
                    } catch (nL) {
                      console.error(nL)
                    }
                }
              } else if ((EO.op & LO.ADD) === LO.ADD && EO.previousValue !== EO.value) {
                const yO = nO[LO.ADD];
                if (yO)
                  for (let kO = yO.length - 1; kO >= 0; kO--) try {
                    yO[kO](EO.value, OO)
                  } catch (nL) {
                    console.error(nL)
                  }
              }
              if (EO.value !== EO.previousValue) {
                const yO = nO[LO.REPLACE];
                if (yO)
                  for (let kO = yO.length - 1; kO >= 0; kO--) try {
                    yO[kO](OO, EO.value)
                  } catch (nL) {
                    console.error(nL)
                  }
              }
            }
            this.uniqueRefIds.add(kO)
          }
        }
        this.isTriggering = !1
      }
    }
    const kL = {
      get(OO) {
        if (OO instanceof Wk) return new EL(OO);
        if ("Uh" in OO.jU) return new EL(OO.jU.Uh);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(OO) {
        if (OO instanceof Wk) return OL(OO);
        if ("Uh" in OO.jU) return OL(OO.jU.Uh);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (OO, yO) => yL(OO, yO)
    };
    class LL {
      _free = [];
      _factory;
      _maxSize;
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = OO, this._maxSize = yO.maxSize ?? 1 / 0;
        const EO = yO.preallocate ?? 0;
        for (let kO = 0; kO < EO; kO++) this._free.push(OO())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(OO) {
        pk.reset(OO), this._free.length < this._maxSize && this._free.push(OO)
      }
      get size() {
        return this._free.length
      }
    }

    function zL(OO) {
      return new LL((() => new OO), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    Fy("map", {
      constructor: Lk
    }), Fy("array", {
      constructor: Ek
    }), Fy("set", {
      constructor: nk
    }), Fy("collection", {
      constructor: zk
    })
  },
  12152: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      __addDisposableResource: () => TO,
      __assign: () => zO,
      __asyncDelegator: () => ZO,
      __asyncGenerator: () => GO,
      __asyncValues: () => vO,
      __await: () => fO,
      __awaiter: () => gO,
      __classPrivateFieldGet: () => oO,
      __classPrivateFieldIn: () => lO,
      __classPrivateFieldSet: () => iO,
      __createBinding: () => bO,
      __decorate: () => dO,
      __disposeResources: () => qO,
      __esDecorate: () => HO,
      __exportStar: () => DO,
      __extends: () => LO,
      __generator: () => wO,
      __importDefault: () => sO,
      __importStar: () => jO,
      __makeTemplateObject: () => JO,
      __metadata: () => tO,
      __param: () => BO,
      __propKey: () => hO,
      __read: () => RO,
      __rest: () => nO,
      __rewriteRelativeImportExtension: () => xO,
      __runInitializers: () => QO,
      __setFunctionName: () => VO,
      __spread: () => KO,
      __spreadArray: () => FO,
      __spreadArrays: () => cO,
      __values: () => UO,
      default: () => NO
    });
    var kO = function(OO, yO) {
      return kO = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(OO, yO) {
        OO.__proto__ = yO
      } || function(OO, yO) {
        for (var EO in yO) Object.prototype.hasOwnProperty.call(yO, EO) && (OO[EO] = yO[EO])
      }, kO(OO, yO)
    };

    function LO(OO, yO) {
      if ("function" !== typeof yO && null !== yO) throw new TypeError("Class extends value " + String(yO) + " is not a constructor or null");

      function EO() {
        this.constructor = OO
      }
      kO(OO, yO), OO.prototype = null === yO ? Object.create(yO) : (EO.prototype = yO.prototype, new EO)
    }
    var zO = function() {
      return zO = Object.assign || function(OO) {
        for (var yO, EO = 1, kO = arguments.length; EO < kO; EO++)
          for (var LO in yO = arguments[EO]) Object.prototype.hasOwnProperty.call(yO, LO) && (OO[LO] = yO[LO]);
        return OO
      }, zO.apply(this, arguments)
    };

    function nO(OO, yO) {
      var EO = {};
      for (var kO in OO) Object.prototype.hasOwnProperty.call(OO, kO) && yO.indexOf(kO) < 0 && (EO[kO] = OO[kO]);
      if (null != OO && "function" === typeof Object.getOwnPropertySymbols) {
        var LO = 0;
        for (kO = Object.getOwnPropertySymbols(OO); LO < kO.length; LO++) yO.indexOf(kO[LO]) < 0 && Object.prototype.propertyIsEnumerable.call(OO, kO[LO]) && (EO[kO[LO]] = OO[kO[LO]])
      }
      return EO
    }

    function dO(OO, yO, EO, kO) {
      var LO, zO = arguments.length,
        nO = zO < 3 ? yO : null === kO ? kO = Object.getOwnPropertyDescriptor(yO, EO) : kO;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) nO = Reflect.decorate(OO, yO, EO, kO);
      else
        for (var dO = OO.length - 1; dO >= 0; dO--)(LO = OO[dO]) && (nO = (zO < 3 ? LO(nO) : zO > 3 ? LO(yO, EO, nO) : LO(yO, EO)) || nO);
      return zO > 3 && nO && Object.defineProperty(yO, EO, nO), nO
    }

    function BO(OO, yO) {
      return function(EO, kO) {
        yO(EO, kO, OO)
      }
    }

    function HO(OO, yO, EO, kO, LO, zO) {
      function nO(OO) {
        if (void 0 !== OO && "function" !== typeof OO) throw new TypeError("Function expected");
        return OO
      }
      for (var dO, BO = kO.kind, HO = "getter" === BO ? "get" : "setter" === BO ? "set" : "value", QO = !yO && OO ? kO.static ? OO : OO.prototype : null, hO = yO || (QO ? Object.getOwnPropertyDescriptor(QO, kO.name) : {}), VO = !1, tO = EO.length - 1; tO >= 0; tO--) {
        var gO = {};
        for (var wO in kO) gO[wO] = "access" === wO ? {} : kO[wO];
        for (var wO in kO.access) gO.access[wO] = kO.access[wO];
        gO.addInitializer = function(OO) {
          if (VO) throw new TypeError("Cannot add initializers after decoration has completed");
          zO.push(nO(OO || null))
        };
        var bO = (0, EO[tO])("accessor" === BO ? {
          get: hO.get,
          set: hO.set
        } : hO[HO], gO);
        if ("accessor" === BO) {
          if (void 0 === bO) continue;
          if (null === bO || "object" !== typeof bO) throw new TypeError("Object expected");
          (dO = nO(bO.get)) && (hO.get = dO), (dO = nO(bO.set)) && (hO.set = dO), (dO = nO(bO.init)) && LO.unshift(dO)
        } else(dO = nO(bO)) && ("field" === BO ? LO.unshift(dO) : hO[HO] = dO)
      }
      QO && Object.defineProperty(QO, kO.name, hO), VO = !0
    }

    function QO(OO, yO, EO) {
      for (var kO = arguments.length > 2, LO = 0; LO < yO.length; LO++) EO = kO ? yO[LO].call(OO, EO) : yO[LO].call(OO);
      return kO ? EO : void 0
    }

    function hO(OO) {
      return "symbol" === typeof OO ? OO : "".concat(OO)
    }

    function VO(OO, yO, EO) {
      return "symbol" === typeof yO && (yO = yO.description ? "[".concat(yO.description, "]") : ""), Object.defineProperty(OO, "name", {
        configurable: !0,
        value: EO ? "".concat(EO, " ", yO) : yO
      })
    }

    function tO(OO, yO) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(OO, yO)
    }

    function gO(OO, yO, EO, kO) {
      return new(EO || (EO = Promise))((function(LO, zO) {
        function nO(OO) {
          try {
            BO(kO.next(OO))
          } catch (yO) {
            zO(yO)
          }
        }

        function dO(OO) {
          try {
            BO(kO.throw(OO))
          } catch (yO) {
            zO(yO)
          }
        }

        function BO(OO) {
          var yO;
          OO.done ? LO(OO.value) : (yO = OO.value, yO instanceof EO ? yO : new EO((function(OO) {
            OO(yO)
          }))).then(nO, dO)
        }
        BO((kO = kO.apply(OO, yO || [])).next())
      }))
    }

    function wO(OO, yO) {
      var EO, kO, LO, zO = {
          label: 0,
          sent: function() {
            if (1 & LO[0]) throw LO[1];
            return LO[1]
          },
          trys: [],
          ops: []
        },
        nO = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return nO.next = dO(0), nO.throw = dO(1), nO.return = dO(2), "function" === typeof Symbol && (nO[Symbol.iterator] = function() {
        return this
      }), nO;

      function dO(dO) {
        return function(BO) {
          return function(dO) {
            if (EO) throw new TypeError("Generator is already executing.");
            for (; nO && (nO = 0, dO[0] && (zO = 0)), zO;) try {
              if (EO = 1, kO && (LO = 2 & dO[0] ? kO.return : dO[0] ? kO.throw || ((LO = kO.return) && LO.call(kO), 0) : kO.next) && !(LO = LO.call(kO, dO[1])).done) return LO;
              switch (kO = 0, LO && (dO = [2 & dO[0], LO.value]), dO[0]) {
                case 0:
                case 1:
                  LO = dO;
                  break;
                case 4:
                  return zO.label++, {
                    value: dO[1],
                    done: !1
                  };
                case 5:
                  zO.label++, kO = dO[1], dO = [0];
                  continue;
                case 7:
                  dO = zO.ops.pop(), zO.trys.pop();
                  continue;
                default:
                  if (!(LO = (LO = zO.trys).length > 0 && LO[LO.length - 1]) && (6 === dO[0] || 2 === dO[0])) {
                    zO = 0;
                    continue
                  }
                  if (3 === dO[0] && (!LO || dO[1] > LO[0] && dO[1] < LO[3])) {
                    zO.label = dO[1];
                    break
                  }
                  if (6 === dO[0] && zO.label < LO[1]) {
                    zO.label = LO[1], LO = dO;
                    break
                  }
                  if (LO && zO.label < LO[2]) {
                    zO.label = LO[2], zO.ops.push(dO);
                    break
                  }
                  LO[2] && zO.ops.pop(), zO.trys.pop();
                  continue
              }
              dO = yO.call(OO, zO)
            } catch (BO) {
              dO = [6, BO], kO = 0
            } finally {
              EO = LO = 0
            }
            if (5 & dO[0]) throw dO[1];
            return {
              value: dO[0] ? dO[1] : void 0,
              done: !0
            }
          }([dO, BO])
        }
      }
    }
    var bO = Object.create ? function(OO, yO, EO, kO) {
      void 0 === kO && (kO = EO);
      var LO = Object.getOwnPropertyDescriptor(yO, EO);
      LO && !("get" in LO ? !yO.__esModule : LO.writable || LO.configurable) || (LO = {
        enumerable: !0,
        get: function() {
          return yO[EO]
        }
      }), Object.defineProperty(OO, kO, LO)
    } : function(OO, yO, EO, kO) {
      void 0 === kO && (kO = EO), OO[kO] = yO[EO]
    };

    function DO(OO, yO) {
      for (var EO in OO) "default" === EO || Object.prototype.hasOwnProperty.call(yO, EO) || bO(yO, OO, EO)
    }

    function UO(OO) {
      var yO = "function" === typeof Symbol && Symbol.iterator,
        EO = yO && OO[yO],
        kO = 0;
      if (EO) return EO.call(OO);
      if (OO && "number" === typeof OO.length) return {
        next: function() {
          return OO && kO >= OO.length && (OO = void 0), {
            value: OO && OO[kO++],
            done: !OO
          }
        }
      };
      throw new TypeError(yO ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function RO(OO, yO) {
      var EO = "function" === typeof Symbol && OO[Symbol.iterator];
      if (!EO) return OO;
      var kO, LO, zO = EO.call(OO),
        nO = [];
      try {
        for (;
          (void 0 === yO || yO-- > 0) && !(kO = zO.next()).done;) nO.push(kO.value)
      } catch (dO) {
        LO = {
          error: dO
        }
      } finally {
        try {
          kO && !kO.done && (EO = zO.return) && EO.call(zO)
        } finally {
          if (LO) throw LO.error
        }
      }
      return nO
    }

    function KO() {
      for (var OO = [], yO = 0; yO < arguments.length; yO++) OO = OO.concat(RO(arguments[yO]));
      return OO
    }

    function cO() {
      for (var OO = 0, yO = 0, EO = arguments.length; yO < EO; yO++) OO += arguments[yO].length;
      var kO = Array(OO),
        LO = 0;
      for (yO = 0; yO < EO; yO++)
        for (var zO = arguments[yO], nO = 0, dO = zO.length; nO < dO; nO++, LO++) kO[LO] = zO[nO];
      return kO
    }

    function FO(OO, yO, EO) {
      if (EO || 2 === arguments.length)
        for (var kO, LO = 0, zO = yO.length; LO < zO; LO++) !kO && LO in yO || (kO || (kO = Array.prototype.slice.call(yO, 0, LO)), kO[LO] = yO[LO]);
      return OO.concat(kO || Array.prototype.slice.call(yO))
    }

    function fO(OO) {
      return this instanceof fO ? (this.v = OO, this) : new fO(OO)
    }

    function GO(OO, yO, EO) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var kO, LO = EO.apply(OO, yO || []),
        zO = [];
      return kO = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), nO("next"), nO("throw"), nO("return", (function(OO) {
        return function(yO) {
          return Promise.resolve(yO).then(OO, HO)
        }
      })), kO[Symbol.asyncIterator] = function() {
        return this
      }, kO;

      function nO(OO, yO) {
        LO[OO] && (kO[OO] = function(yO) {
          return new Promise((function(EO, kO) {
            zO.push([OO, yO, EO, kO]) > 1 || dO(OO, yO)
          }))
        }, yO && (kO[OO] = yO(kO[OO])))
      }

      function dO(OO, yO) {
        try {
          (EO = LO[OO](yO)).value instanceof fO ? Promise.resolve(EO.value.v).then(BO, HO) : QO(zO[0][2], EO)
        } catch (kO) {
          QO(zO[0][3], kO)
        }
        var EO
      }

      function BO(OO) {
        dO("next", OO)
      }

      function HO(OO) {
        dO("throw", OO)
      }

      function QO(OO, yO) {
        OO(yO), zO.shift(), zO.length && dO(zO[0][0], zO[0][1])
      }
    }

    function ZO(OO) {
      var yO, EO;
      return yO = {}, kO("next"), kO("throw", (function(OO) {
        throw OO
      })), kO("return"), yO[Symbol.iterator] = function() {
        return this
      }, yO;

      function kO(kO, LO) {
        yO[kO] = OO[kO] ? function(yO) {
          return (EO = !EO) ? {
            value: fO(OO[kO](yO)),
            done: !1
          } : LO ? LO(yO) : yO
        } : LO
      }
    }

    function vO(OO) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var yO, EO = OO[Symbol.asyncIterator];
      return EO ? EO.call(OO) : (OO = UO(OO), yO = {}, kO("next"), kO("throw"), kO("return"), yO[Symbol.asyncIterator] = function() {
        return this
      }, yO);

      function kO(EO) {
        yO[EO] = OO[EO] && function(yO) {
          return new Promise((function(kO, LO) {
            (function(OO, yO, EO, kO) {
              Promise.resolve(kO).then((function(yO) {
                OO({
                  value: yO,
                  done: EO
                })
              }), yO)
            })(kO, LO, (yO = OO[EO](yO)).done, yO.value)
          }))
        }
      }
    }

    function JO(OO, yO) {
      return Object.defineProperty ? Object.defineProperty(OO, "raw", {
        value: yO
      }) : OO.raw = yO, OO
    }
    var pO = Object.create ? function(OO, yO) {
        Object.defineProperty(OO, "default", {
          enumerable: !0,
          value: yO
        })
      } : function(OO, yO) {
        OO.default = yO
      },
      mO = function(OO) {
        return mO = Object.getOwnPropertyNames || function(OO) {
          var yO = [];
          for (var EO in OO) Object.prototype.hasOwnProperty.call(OO, EO) && (yO[yO.length] = EO);
          return yO
        }, mO(OO)
      };

    function jO(OO) {
      if (OO && OO.__esModule) return OO;
      var yO = {};
      if (null != OO)
        for (var EO = mO(OO), kO = 0; kO < EO.length; kO++) "default" !== EO[kO] && bO(yO, OO, EO[kO]);
      return pO(yO, OO), yO
    }

    function sO(OO) {
      return OO && OO.__esModule ? OO : {
        default: OO
      }
    }

    function oO(OO, yO, EO, kO) {
      if ("a" === EO && !kO) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof yO ? OO !== yO || !kO : !yO.has(OO)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === EO ? kO : "a" === EO ? kO.call(OO) : kO ? kO.value : yO.get(OO)
    }

    function iO(OO, yO, EO, kO, LO) {
      if ("m" === kO) throw new TypeError("Private method is not writable");
      if ("a" === kO && !LO) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof yO ? OO !== yO || !LO : !yO.has(OO)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === kO ? LO.call(OO, EO) : LO ? LO.value = EO : yO.set(OO, EO), EO
    }

    function lO(OO, yO) {
      if (null === yO || "object" !== typeof yO && "function" !== typeof yO) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof OO ? yO === OO : OO.has(yO)
    }

    function TO(OO, yO, EO) {
      if (null !== yO && void 0 !== yO) {
        if ("object" !== typeof yO && "function" !== typeof yO) throw new TypeError("Object expected.");
        var kO, LO;
        if (EO) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          kO = yO[Symbol.asyncDispose]
        }
        if (void 0 === kO) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          kO = yO[Symbol.dispose], EO && (LO = kO)
        }
        if ("function" !== typeof kO) throw new TypeError("Object not disposable.");
        LO && (kO = function() {
          try {
            LO.call(this)
          } catch (OO) {
            return Promise.reject(OO)
          }
        }), OO.stack.push({
          value: yO,
          dispose: kO,
          async: EO
        })
      } else EO && OO.stack.push({
        async: !0
      });
      return yO
    }
    var uO = "function" === typeof SuppressedError ? SuppressedError : function(OO, yO, EO) {
      var kO = new Error(EO);
      return kO.name = "SuppressedError", kO.error = OO, kO.suppressed = yO, kO
    };

    function qO(OO) {
      function yO(yO) {
        OO.error = OO.hasError ? new uO(yO, OO.error, "An error was suppressed during disposal.") : yO, OO.hasError = !0
      }
      var EO, kO = 0;
      return function LO() {
        for (; EO = OO.stack.pop();) try {
          if (!EO.async && 1 === kO) return kO = 0, OO.stack.push(EO), Promise.resolve().then(LO);
          if (EO.dispose) {
            var zO = EO.dispose.call(EO.value);
            if (EO.async) return kO |= 2, Promise.resolve(zO).then(LO, (function(OO) {
              return yO(OO), LO()
            }))
          } else kO |= 1
        } catch (nO) {
          yO(nO)
        }
        if (1 === kO) return OO.hasError ? Promise.reject(OO.error) : Promise.resolve();
        if (OO.hasError) throw OO.error
      }()
    }

    function xO(OO, yO) {
      return "string" === typeof OO && /^\.\.?\//.test(OO) ? OO.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(OO, EO, kO, LO, zO) {
        return EO ? yO ? ".jsx" : ".js" : !kO || LO && zO ? kO + LO + "." + zO.toLowerCase() + "js" : OO
      })) : OO
    }
    const NO = {
      __extends: LO,
      __assign: zO,
      __rest: nO,
      __decorate: dO,
      __param: BO,
      __esDecorate: HO,
      __runInitializers: QO,
      __propKey: hO,
      __setFunctionName: VO,
      __metadata: tO,
      __awaiter: gO,
      __generator: wO,
      __createBinding: bO,
      __exportStar: DO,
      __values: UO,
      __read: RO,
      __spread: KO,
      __spreadArrays: cO,
      __spreadArray: FO,
      __await: fO,
      __asyncGenerator: GO,
      __asyncDelegator: ZO,
      __asyncValues: vO,
      __makeTemplateObject: JO,
      __importStar: jO,
      __importDefault: sO,
      __classPrivateFieldGet: oO,
      __classPrivateFieldSet: iO,
      __classPrivateFieldIn: lO,
      __addDisposableResource: TO,
      __disposeResources: qO,
      __rewriteRelativeImportExtension: xO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);