export const id = 214;
export const ids = [214];
export const modules = {
  11019: (VV, XV) => {
    XV.discordURLBuilder = function(VV) {
      var XV;
      const PV = (null === (XV = null === window || void 0 === window ? void 0 : window.location) || void 0 === XV ? void 0 : XV.hostname) || "localhost",
        tV = VV.hostname.split("."),
        pV = !VV.hostname.includes("trycloudflare.com") && !VV.hostname.includes("discordsays.com") && tV.length > 2 ? `/${tV[0]}` : "";
      return VV.pathname.startsWith("/.proxy") ? `${VV.protocol}//${PV}${pV}${VV.pathname}${VV.search}` : `${VV.protocol}//${PV}/.proxy/colyseus${pV}${VV.pathname}${VV.search}`
    }
  },
  11005: (VV, XV, PV) => {
    var tV, pV, fV, IV, SV = PV(10918),
      gV = PV(11014),
      jV = PV(10972);
    tV = new WeakMap, pV = new WeakMap, fV = new WeakMap, IV = new WeakMap, XV.Auth = class {
      constructor(VV) {
        this.http = VV, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, tV.set(this, !1), pV.set(this, void 0), fV.set(this, void 0), IV.set(this, jV.createNanoEvents()), gV.getItem(this.settings.key, (VV => this.token = VV))
      }
      set token(VV) {
        this.http.authToken = VV
      }
      get token() {
        return this.http.authToken
      }
      onChange(VV) {
        const XV = SV.__classPrivateFieldGet(this, IV, "f").on("change", VV);
        return SV.__classPrivateFieldGet(this, tV, "f") || SV.__classPrivateFieldSet(this, pV, new Promise(((VV, XV) => {
          this.getUserData().then((VV => {
            this.emitChange(Object.assign(Object.assign({}, VV), {
              token: this.token
            }))
          })).catch((VV => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            VV()
          }))
        })), "f"), SV.__classPrivateFieldSet(this, tV, !0, "f"), XV
      }
      getUserData() {
        return SV.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(VV, XV, PV) {
        return SV.__awaiter(this, void 0, void 0, (function*() {
          const tV = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: VV,
              password: XV,
              options: PV
            }
          })).data;
          return this.emitChange(tV), tV
        }))
      }
      signInWithEmailAndPassword(VV, XV) {
        return SV.__awaiter(this, void 0, void 0, (function*() {
          const PV = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: VV,
              password: XV
            }
          })).data;
          return this.emitChange(PV), PV
        }))
      }
      signInAnonymously(VV) {
        return SV.__awaiter(this, void 0, void 0, (function*() {
          const XV = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: VV
            }
          })).data;
          return this.emitChange(XV), XV
        }))
      }
      sendPasswordResetEmail(VV) {
        return SV.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: VV
            }
          })).data
        }))
      }
      signInWithProvider(VV) {
        return SV.__awaiter(this, arguments, void 0, (function*(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((PV, tV) => {
            const pV = XV.width || 480,
              IV = XV.height || 768,
              gV = this.token ? `?token=${this.token}` : "",
              jV = `Login with ${VV[0].toUpperCase()+VV.substring(1)}`,
              ZV = this.http.client.getHttpEndpoint(`${XV.prefix||`${this.settings.path}/provider`}/${VV}${gV}`),
              cV = screen.width / 2 - pV / 2,
              bV = screen.height / 2 - IV / 2;
            SV.__classPrivateFieldSet(this, fV, window.open(ZV, jV, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + pV + ", height=" + IV + ", top=" + bV + ", left=" + cV), "f");
            const kV = VV => {
                void 0 === VV.data.user && void 0 === VV.data.token || (clearInterval(LV), SV.__classPrivateFieldGet(this, fV, "f").close(), SV.__classPrivateFieldSet(this, fV, void 0, "f"), window.removeEventListener("message", kV), void 0 !== VV.data.error ? tV(VV.data.error) : (PV(VV.data), this.emitChange(VV.data)))
              },
              LV = setInterval((() => {
                SV.__classPrivateFieldGet(this, fV, "f") && !SV.__classPrivateFieldGet(this, fV, "f").closed || (SV.__classPrivateFieldSet(this, fV, void 0, "f"), tV("iV"), window.removeEventListener("message", kV))
              }), 200);
            window.addEventListener("message", kV)
          }))
        }))
      }
      signOut() {
        return SV.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(VV) {
        void 0 !== VV.token && (this.token = VV.token, null === VV.token ? gV.removeItem(this.settings.key) : gV.setItem(this.settings.key, VV.token)), SV.__classPrivateFieldGet(this, IV, "f").emit("change", VV)
      }
    }
  },
  10910: (VV, XV, PV) => {
    var tV, pV = PV(10918),
      fV = PV(10920),
      IV = PV(10925),
      SV = PV(10994),
      gV = PV(11005),
      jV = PV(11019);
    class ZV extends Error {
      constructor(VV, XV) {
        super(VV), this.code = XV, this.name = "MatchMakeError", Object.setPrototypeOf(this, ZV.prototype)
      }
    }
    const cV = "undefined" !== typeof window && "undefined" !== typeof(null === (tV = null === window || void 0 === window ? void 0 : window.location) || void 0 === tV ? void 0 : tV.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class bV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cV,
          XV = arguments.length > 1 ? arguments[1] : void 0;
        var PV, tV;
        if ("string" === typeof VV) {
          const XV = VV.startsWith("/") ? new URL(VV, cV) : new URL(VV),
            PV = "https:" === XV.protocol || "wss:" === XV.protocol,
            tV = Number(XV.port || (PV ? 443 : 80));
          this.settings = {
            hostname: XV.hostname,
            pathname: XV.pathname,
            port: tV,
            secure: PV,
            searchParams: XV.searchParams.toString() || void 0
          }
        } else void 0 === VV.port && (VV.port = VV.secure ? 443 : 80), void 0 === VV.pathname && (VV.pathname = ""), this.settings = VV;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new SV.HTTP(this, (null === XV || void 0 === XV ? void 0 : XV.headers) || {}), this.auth = new gV.Auth(this.http), this.urlBuilder = null === XV || void 0 === XV ? void 0 : XV.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (tV = null === (PV = null === window || void 0 === window ? void 0 : window.location) || void 0 === PV ? void 0 : PV.hostname) || void 0 === tV ? void 0 : tV.includes("discordsays.com")) && (this.urlBuilder = jV.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(VV) {
        return pV.__awaiter(this, arguments, void 0, (function*(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            PV = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", VV, XV, PV)
        }))
      }
      create(VV) {
        return pV.__awaiter(this, arguments, void 0, (function*(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            PV = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", VV, XV, PV)
        }))
      }
      join(VV) {
        return pV.__awaiter(this, arguments, void 0, (function*(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            PV = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", VV, XV, PV)
        }))
      }
      joinById(VV) {
        return pV.__awaiter(this, arguments, void 0, (function*(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            PV = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", VV, XV, PV)
        }))
      }
      reconnect(VV, XV) {
        return pV.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof VV && "string" === typeof XV) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [PV, tV] = VV.split(":");
          if (!PV || !tV) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", PV, {
            reconnectionToken: tV
          }, XV)
        }))
      }
      consumeSeatReservation(VV, XV, PV) {
        return pV.__awaiter(this, void 0, void 0, (function*() {
          const tV = this.createRoom(VV.room.name, XV);
          tV.roomId = VV.room.roomId, tV.sessionId = VV.sessionId;
          const IV = {
            sessionId: tV.sessionId
          };
          VV.reconnectionToken && (IV.reconnectionToken = VV.reconnectionToken);
          const SV = PV || tV;
          return tV.connect(this.buildEndpoint(VV.room, IV, VV.protocol), VV.devMode && (() => pV.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${tV.roomId}'...`);
            let PV = 0;
            const fV = () => pV.__awaiter(this, void 0, void 0, (function*() {
              PV++;
              try {
                yield this.consumeSeatReservation(VV, XV, SV), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${tV.roomId}'`)
              } catch (pV) {
                PV < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${PV} out of 8)`), setTimeout(fV, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(fV, 2e3)
          }))), SV, VV, this.http.headers), new Promise(((VV, XV) => {
            const PV = (VV, PV) => XV(new fV.ServerError(VV, PV));
            SV.onError.once(PV), SV.onJoin.once((() => {
              SV.onError.remove(PV), setTimeout((() => {
                try {
                  const VV = [34, 106, 12, 125, 51, 244, 144, 127, 70, 82, 188, 234, 121, 230, 162, 104, 240, 28, 193, 176];
                  VV && SV.mC(128, new Uint8Array(VV))
                } catch {}
              }), 3e3), VV(SV)
            }))
          }))
        }))
      }
      createMatchMakeRequest(VV, XV) {
        return pV.__awaiter(this, arguments, void 0, (function*(VV, XV) {
          let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            tV = arguments.length > 3 ? arguments[3] : void 0,
            pV = arguments.length > 4 ? arguments[4] : void 0;
          const fV = (yield this.http.post(`matchmake/${VV}/${XV}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(PV)
          })).data;
          if (fV.error) throw new ZV(fV.error, fV.code);
          return "reconnect" === VV && (fV.reconnectionToken = PV.reconnectionToken), yield this.consumeSeatReservation(fV, tV, pV)
        }))
      }
      createRoom(VV, XV) {
        return new IV.kb(VV, XV)
      }
      buildEndpoint(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          tV = this.settings.searchParams || "";
        this.http.authToken && (XV._authToken = this.http.authToken);
        for (const IV in XV) XV.hasOwnProperty(IV) && (tV += (tV ? "&" : "") + `${IV}=${XV[IV]}`);
        "h3" === PV && (PV = "http");
        let pV = this.settings.secure ? `${PV}s://` : `${PV}://`;
        VV.publicAddress ? pV += `${VV.publicAddress}` : pV += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const fV = `${pV}/${VV.processId}/${VV.roomId}?${tV}`;
        return this.urlBuilder ? this.urlBuilder(new URL(fV)) : fV
      }
      getHttpEndpoint() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const XV = VV.startsWith("/") ? VV : `/${VV}`;
        let PV = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${XV}`;
        return this.settings.searchParams && (PV += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(PV)) : PV
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    bV.VERSION = "0.16.22", XV.Client = bV, XV.MatchMakeError = ZV
  },
  10931: (VV, XV, PV) => {
    var tV = PV(10934),
      pV = PV(10948);
    XV.Connection = class {
      constructor(VV) {
        if (this.events = {}, "h3" === VV) this.transport = new tV.H3TransportTransport(this.events);
        else this.transport = new pV.WebSocketTransport(this.events)
      }
      connect(VV, XV) {
        this.transport.connect.call(this.transport, VV, XV)
      }
      send(VV) {
        this.transport.send(VV)
      }
      sendUnreliable(VV) {
        this.transport.sendUnreliable(VV)
      }
      close(VV, XV) {
        this.transport.close(VV, XV)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  10994: (VV, XV, PV) => {
    var tV = PV(10920);

    function pV(VV) {
      var XV = Object.create(null);
      return VV && Object.keys(VV).forEach((function(PV) {
        if ("default" !== PV) {
          var tV = Object.getOwnPropertyDescriptor(VV, PV);
          Object.defineProperty(XV, PV, tV.get ? tV : {
            enumerable: !0,
            get: function() {
              return VV[PV]
            }
          })
        }
      })), XV.default = VV, Object.freeze(XV)
    }
    var fV = pV(PV(10999));
    XV.HTTP = class {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = VV, this.headers = XV
      }
      get(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", VV, XV)
      }
      post(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", VV, XV)
      }
      del(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", VV, XV)
      }
      put(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", VV, XV)
      }
      request(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return fV[VV](this.client.getHttpEndpoint(XV), this.getOptions(PV)).catch((VV => {
          var XV;
          if (VV.aborted) throw new tV.AbortError("Request aborted");
          const PV = VV.statusCode,
            pV = (null === (XV = VV.data) || void 0 === XV ? void 0 : XV.error) || VV.statusMessage || VV.message;
          if (!PV && !pV) throw VV;
          throw new tV.ServerError(PV, pV)
        }))
      }
      getOptions(VV) {
        return VV.headers = Object.assign({}, this.headers, VV.headers), this.authToken && (VV.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (VV.withCredentials = !0), VV
      }
    }
  },
  10959: (VV, XV) => {
    var PV, tV;
    XV.Protocol = void 0, (PV = XV.Protocol || (XV.Protocol = {}))[PV.HANDSHAKE = 9] = "HANDSHAKE", PV[PV.JOIN_ROOM = 10] = "JOIN_ROOM", PV[PV.ERROR = 11] = "ERROR", PV[PV.LEAVE_ROOM = 12] = "LEAVE_ROOM", PV[PV.ROOM_DATA = 13] = "ROOM_DATA", PV[PV.ROOM_STATE = 14] = "ROOM_STATE", PV[PV.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", PV[PV.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", PV[PV.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", XV.ErrorCode = void 0, (tV = XV.ErrorCode || (XV.ErrorCode = {}))[tV.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", tV[tV.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", tV[tV.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", tV[tV.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", tV[tV.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", tV[tV.AUTH_FAILED = 4215] = "AUTH_FAILED", tV[tV.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  10925: (VV, XV, PV) => {
    var tV = PV(10931),
      pV = PV(10959),
      fV = PV(10963),
      IV = PV(10972),
      SV = PV(10978),
      gV = PV(10940),
      jV = PV(10983),
      ZV = PV(10920),
      cV = PV(10992);
    class bV {
      constructor(VV, XV) {
        this.onStateChange = SV.createSignal(), this.onError = SV.createSignal(), this.WU = SV.createSignal(), this.onJoin = SV.createSignal(), this.hasJoined = !1, this.onMessageHandlers = IV.createNanoEvents(), this.roomId = null, this.name = VV, this.packr = new cV.Packr, this.packr.encode(void 0), XV && (this.aY = new(fV.getSerializer("schema")), this.rootSchema = XV, this.aY.state = new XV), this.onError(((VV, XV) => {
          var PV;
          return null === (PV = console.warn) || void 0 === PV ? void 0 : PV.call(console, `colyseus.js - onError => (${VV}) ${XV}`)
        })), this.WU((() => this.Jw()))
      }
      connect(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          pV = arguments.length > 3 ? arguments[3] : void 0,
          fV = arguments.length > 4 ? arguments[4] : void 0;
        const IV = new tV.Connection(pV.protocol);
        if (PV.connection = IV, IV.events.onmessage = bV.prototype.onMessageCallback.bind(PV), IV.events.onclose = function(VV) {
            var tV;
            if (!PV.hasJoined) return null === (tV = console.warn) || void 0 === tV || tV.call(console, `Room connection was closed unexpectedly (${VV.code}): ${VV.reason}`), void PV.onError.invoke(VV.code, VV.reason);
            VV.code === ZV.CloseCode.DEVMODE_RESTART && XV ? XV() : (PV.WU.invoke(VV.code, VV.reason), PV.destroy())
          }, IV.events.onerror = function(VV) {
            var XV;
            null === (XV = console.warn) || void 0 === XV || XV.call(console, `Room, onError (${VV.code}): ${VV.reason}`), PV.onError.invoke(VV.code, VV.reason)
          }, "h3" === pV.protocol) {
          const XV = new URL(VV);
          IV.connect(XV.origin, pV)
        } else IV.connect(VV, fV)
      }
      leave() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((XV => {
          this.WU((VV => XV(VV))), this.connection ? VV ? (this.packr.buffer[0] = pV.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.WU.invoke(ZV.CloseCode.CONSENTED)
        }))
      }
      Gw(VV, XV) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(VV), XV)
      }
      send(VV, XV) {
        const PV = {
          offset: 1
        };
        this.packr.buffer[0] = pV.Protocol.ROOM_DATA, "string" === typeof VV ? gV.encode.string(this.packr.buffer, VV, PV) : gV.encode.number(this.packr.buffer, VV, PV), this.packr.position = 0;
        const tV = void 0 !== XV ? this.packr.pack(XV, 2048 + PV.offset) : this.packr.buffer.subarray(0, PV.offset);
        this.connection.send(tV)
      }
      sendUnreliable(VV, XV) {
        const PV = {
          offset: 1
        };
        this.packr.buffer[0] = pV.Protocol.ROOM_DATA, "string" === typeof VV ? gV.encode.string(this.packr.buffer, VV, PV) : gV.encode.number(this.packr.buffer, VV, PV), this.packr.position = 0;
        const tV = void 0 !== XV ? this.packr.pack(XV, 2048 + PV.offset) : this.packr.buffer.subarray(0, PV.offset);
        this.connection.sendUnreliable(tV)
      }
      mC(VV, XV) {
        const PV = {
          offset: 1
        };
        if (this.packr.buffer[0] = pV.Protocol.ROOM_DATA_BYTES, "string" === typeof VV ? gV.encode.string(this.packr.buffer, VV, PV) : gV.encode.number(this.packr.buffer, VV, PV), XV.byteLength + PV.offset > this.packr.buffer.byteLength) {
          const VV = new Uint8Array(PV.offset + XV.byteLength);
          VV.set(this.packr.buffer), this.packr.useBuffer(VV)
        }
        this.packr.buffer.set(XV, PV.offset), this.connection.send(this.packr.buffer.subarray(0, PV.offset + XV.byteLength))
      }
      get state() {
        return this.aY.getState()
      }
      Jw() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.WU.clear(), this.onMessageHandlers.events = {}, this.aY instanceof jV.JG && (this.aY.jc.root.callbacks = {})
      }
      onMessageCallback(VV) {
        const XV = new Uint8Array(VV.data),
          PV = {
            offset: 1
          },
          tV = XV[0];
        if (tV === pV.Protocol.JOIN_ROOM) {
          const VV = gV.decode.utf8Read(XV, PV, XV[PV.offset++]);
          if (this.serializerId = gV.decode.utf8Read(XV, PV, XV[PV.offset++]), !this.aY) {
            const VV = fV.getSerializer(this.serializerId);
            this.aY = new VV
          }
          XV.byteLength > PV.offset && this.aY.handshake && this.aY.handshake(XV, PV), this.reconnectionToken = `${this.roomId}:${VV}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = pV.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (tV === pV.Protocol.ERROR) {
          const VV = gV.decode.number(XV, PV),
            tV = gV.decode.string(XV, PV);
          this.onError.invoke(VV, tV)
        } else if (tV === pV.Protocol.LEAVE_ROOM) this.leave();
        else if (tV === pV.Protocol.ROOM_STATE) this.aY.setState(XV, PV), this.onStateChange.invoke(this.aY.getState());
        else if (tV === pV.Protocol.ROOM_STATE_PATCH) this.aY.patch(XV, PV), this.onStateChange.invoke(this.aY.getState());
        else if (tV === pV.Protocol.ROOM_DATA) {
          const VV = gV.decode.stringCheck(XV, PV) ? gV.decode.string(XV, PV) : gV.decode.number(XV, PV),
            tV = XV.byteLength > PV.offset ? cV.unpack(XV, {
              start: PV.offset
            }) : void 0;
          this.dispatchMessage(VV, tV)
        } else if (tV === pV.Protocol.ROOM_DATA_BYTES) {
          const VV = gV.decode.stringCheck(XV, PV) ? gV.decode.string(XV, PV) : gV.decode.number(XV, PV);
          this.dispatchMessage(VV, XV.subarray(PV.offset))
        }
      }
      dispatchMessage(VV, XV) {
        var PV;
        const tV = this.getMessageHandlerKey(VV);
        this.onMessageHandlers.events[tV] ? this.onMessageHandlers.emit(tV, XV) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", VV, XV) : null === (PV = console.warn) || void 0 === PV || PV.call(console, `colyseus.js: onMessage() not registered for type '${VV}'.`)
      }
      destroy() {
        this.aY && this.aY.teardown()
      }
      getMessageHandlerKey(VV) {
        switch (typeof VV) {
          case "string":
            return VV;
          case "number":
            return `i${VV}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    XV.kb = bV
  },
  11014: (VV, XV, PV) => {
    var tV = PV(10918);
    let pV;

    function fV() {
      if (!pV) try {
        pV = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (VV) {}
      return pV || "undefined" === typeof globalThis.indexedDB || (pV = new IV), pV || (pV = {
        cache: {},
        setItem: function(VV, XV) {
          this.cache[VV] = XV
        },
        getItem: function(VV) {
          this.cache[VV]
        },
        removeItem: function(VV) {
          delete this.cache[VV]
        }
      }), pV
    }
    class IV {
      constructor() {
        this.dbPromise = new Promise((VV => {
          const XV = indexedDB.open("_colyseus_storage", 1);
          XV.onupgradeneeded = () => XV.result.createObjectStore("store"), XV.onsuccess = () => VV(XV.result)
        }))
      }
      tx(VV, XV) {
        return tV.__awaiter(this, void 0, void 0, (function*() {
          const PV = (yield this.dbPromise).transaction("store", VV).objectStore("store");
          return XV(PV)
        }))
      }
      setItem(VV, XV) {
        return this.tx("readwrite", (PV => PV.put(XV, VV))).then()
      }
      getItem(VV) {
        return tV.__awaiter(this, void 0, void 0, (function*() {
          const XV = yield this.tx("readonly", (XV => XV.get(VV)));
          return new Promise((VV => {
            XV.onsuccess = () => VV(XV.result)
          }))
        }))
      }
      removeItem(VV) {
        return this.tx("readwrite", (XV => XV.delete(VV))).then()
      }
    }
    XV.getItem = function(VV, XV) {
      const PV = fV().getItem(VV);
      "undefined" !== typeof Promise && PV instanceof Promise ? PV.then((VV => XV(VV))) : XV(PV)
    }, XV.removeItem = function(VV) {
      fV().removeItem(VV)
    }, XV.setItem = function(VV, XV) {
      fV().setItem(VV, XV)
    }
  },
  10972: (VV, XV) => {
    XV.createNanoEvents = () => ({
      emit(VV) {
        let XV = this.events[VV] || [];
        for (var PV = arguments.length, tV = new Array(PV > 1 ? PV - 1 : 0), pV = 1; pV < PV; pV++) tV[pV - 1] = arguments[pV];
        for (let fV = 0, IV = XV.length; fV < IV; fV++) XV[fV](...tV)
      },
      events: {},
      on(VV, XV) {
        var PV;
        return (null === (PV = this.events[VV]) || void 0 === PV ? void 0 : PV.push(XV)) || (this.events[VV] = [XV]), () => {
          var PV;
          this.events[VV] = null === (PV = this.events[VV]) || void 0 === PV ? void 0 : PV.filter((VV => XV !== VV))
        }
      }
    })
  },
  10978: (VV, XV) => {
    class PV {
      constructor() {
        this.handlers = []
      }
      register(VV) {
        return this.handlers.push(VV), this
      }
      invoke() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        this.handlers.forEach((VV => VV.apply(this, XV)))
      }
      invokeAsync() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        return Promise.all(this.handlers.map((VV => VV.apply(this, XV))))
      }
      remove(VV) {
        const XV = this.handlers.indexOf(VV);
        this.handlers[XV] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    XV.EventEmitter = PV, XV.createSignal = function() {
      const VV = new PV;

      function XV(XV) {
        return VV.register(XV, null === this)
      }
      return XV.once = XV => {
        const PV = function() {
          for (var tV = arguments.length, pV = new Array(tV), fV = 0; fV < tV; fV++) pV[fV] = arguments[fV];
          XV.apply(this, pV), VV.remove(PV)
        };
        VV.register(PV)
      }, XV.remove = XV => VV.remove(XV), XV.invoke = function() {
        return VV.invoke(...arguments)
      }, XV.invokeAsync = function() {
        return VV.invokeAsync(...arguments)
      }, XV.clear = () => VV.clear(), XV
    }
  },
  10920: (VV, XV) => {
    var PV;
    XV.CloseCode = void 0, (PV = XV.CloseCode || (XV.CloseCode = {}))[PV.CONSENTED = 4e3] = "CONSENTED", PV[PV.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class tV extends Error {
      constructor(VV, XV) {
        super(XV), this.name = "ServerError", this.code = VV
      }
    }
    class pV extends Error {
      constructor(VV) {
        super(VV), this.name = "AbortError"
      }
    }
    XV.AbortError = pV, XV.ServerError = tV
  },
  10895: (VV, XV, PV) => {
    PV(10902);
    var tV = PV(10910),
      pV = PV(10959),
      fV = PV(10925),
      IV = PV(11005),
      SV = PV(10920),
      gV = PV(10983),
      jV = PV(11021),
      ZV = PV(10963);
    ZV.registerSerializer("schema", gV.JG), ZV.registerSerializer("none", jV.NoneSerializer), XV.Client = tV.Client, XV.MatchMakeError = tV.MatchMakeError, Object.defineProperty(XV, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return pV.ErrorCode
      }
    }), Object.defineProperty(XV, "Protocol", {
      enumerable: !0,
      get: function() {
        return pV.Protocol
      }
    }), XV.kb = fV.kb, XV.Auth = IV.Auth, XV.ServerError = SV.ServerError, XV.JG = gV.JG, XV.getStateCallbacks = gV.getStateCallbacks, XV.registerSerializer = ZV.registerSerializer
  },
  10902: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = VV => null !== VV && "object" === typeof VV && VV.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  11021: (VV, XV) => {
    XV.NoneSerializer = class {
      setState(VV) {}
      getState() {
        return null
      }
      patch(VV) {}
      teardown() {}
      handshake(VV) {}
    }
  },
  10983: (VV, XV, PV) => {
    var tV = PV(10940);
    XV.JG = class {
      setState(VV, XV) {
        this.jc.decode(VV, XV)
      }
      getState() {
        return this.state
      }
      patch(VV, XV) {
        return this.jc.decode(VV, XV)
      }
      teardown() {
        this.jc.root.clearRefs()
      }
      handshake(VV, XV) {
        this.state ? (tV.Reflection.decode(VV, XV), this.jc = new tV.Decoder(this.state)) : (this.jc = tV.Reflection.decode(VV, XV), this.state = this.jc.state)
      }
    }, XV.getStateCallbacks = function(VV) {
      try {
        return tV.getDecoderStateCallbacks(VV.aY.jc)
      } catch (XV) {
        return
      }
    }
  },
  10963: (VV, XV) => {
    const PV = {};
    XV.getSerializer = function(VV) {
      const XV = PV[VV];
      if (!XV) throw new Error("missing serializer: " + VV);
      return XV
    }, XV.registerSerializer = function(VV, XV) {
      PV[VV] = XV
    }
  },
  10934: (VV, XV, PV) => {
    var tV = PV(10918),
      pV = PV(10940);
    XV.H3TransportTransport = class {
      constructor(VV) {
        this.events = VV, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const PV = XV.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(XV.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(VV, PV), this.wt.ready.then((VV => {
          console.log("WebTransport ready!", VV), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((VV => {
            this.reader = VV.value.readable.getReader(), this.writer = VV.value.writable.getWriter(), this.sendSeatReservation(XV.room.roomId, XV.sessionId, XV.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((VV => {
            console.error("failed to read incoming stream", VV), console.error("TODO: close the connection")
          }))
        })).catch((VV => {
          console.log("WebTransport not ready!", VV), this._close()
        })), this.wt.closed.then((VV => {
          console.log("WebTransport closed w/ success", VV), this.events.onclose({
            code: VV.closeCode,
            reason: VV.reason
          })
        })).catch((VV => {
          console.log("WebTransport closed w/ error", VV), this.events.onerror(VV), this.events.onclose({
            code: VV.closeCode,
            reason: VV.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(VV) {
        const XV = pV.encode.number(this.lengthPrefixBuffer, VV.length, {
            offset: 0
          }),
          PV = new Uint8Array(XV + VV.length);
        PV.set(this.lengthPrefixBuffer.subarray(0, XV), 0), PV.set(VV, XV), this.writer.write(PV)
      }
      sendUnreliable(VV) {
        const XV = pV.encode.number(this.lengthPrefixBuffer, VV.length, {
            offset: 0
          }),
          PV = new Uint8Array(XV + VV.length);
        PV.set(this.lengthPrefixBuffer.subarray(0, XV), 0), PV.set(VV, XV), this.unreliableWriter.write(PV)
      }
      close(VV, XV) {
        try {
          this.wt.close({
            closeCode: VV,
            reason: XV
          })
        } catch (PV) {
          console.error(PV)
        }
      }
      readIncomingData() {
        return tV.__awaiter(this, void 0, void 0, (function*() {
          let VV;
          for (; this.isOpen;) {
            try {
              VV = yield this.reader.read();
              const XV = VV.value,
                PV = {
                  offset: 0
                };
              do {
                const VV = pV.decode.number(XV, PV);
                this.events.onmessage({
                  data: XV.subarray(PV.offset, PV.offset + VV)
                }), PV.offset += VV
              } while (PV.offset < XV.length)
            } catch (XV) {
              -1 === XV.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", XV);
              break
            }
            if (VV.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return tV.__awaiter(this, void 0, void 0, (function*() {
          let VV;
          for (; this.isOpen;) {
            try {
              VV = yield this.unreliableReader.read();
              const XV = VV.value,
                PV = {
                  offset: 0
                };
              do {
                const VV = pV.decode.number(XV, PV);
                this.events.onmessage({
                  data: XV.subarray(PV.offset, PV.offset + VV)
                }), PV.offset += VV
              } while (PV.offset < XV.length)
            } catch (XV) {
              -1 === XV.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", XV);
              break
            }
            if (VV.done) break
          }
        }))
      }
      sendSeatReservation(VV, XV, PV) {
        const tV = {
            offset: 0
          },
          fV = [];
        pV.encode.string(fV, VV, tV), pV.encode.string(fV, XV, tV), PV && pV.encode.string(fV, PV, tV), this.writer.write(new Uint8Array(fV).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  10948: (VV, XV, PV) => {
    var tV = PV(10955);
    const pV = globalThis.WebSocket || tV;
    XV.WebSocketTransport = class {
      constructor(VV) {
        this.events = VV
      }
      send(VV) {
        this.ws.send(VV)
      }
      sendUnreliable(VV) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(VV, XV) {
        try {
          this.ws = new pV(VV, {
            headers: XV,
            protocols: this.protocols
          })
        } catch (PV) {
          this.ws = new pV(VV, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(VV, XV) {
        this.ws.close(VV, XV)
      }
      get isOpen() {
        return this.ws.readyState === pV.OPEN
      }
    }
  },
  10955: VV => {
    VV.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  10999: (VV, XV, PV) => {
    function tV(VV, XV) {
      XV.headers = VV.headers || {}, XV.statusMessage = VV.statusText, XV.statusCode = VV.status, XV.data = VV.response
    }

    function pV(VV, XV, PV) {
      return new Promise((function(pV, fV) {
        PV = PV || {};
        var IV, SV, gV, jV = new XMLHttpRequest,
          ZV = PV.body,
          cV = PV.headers || {};
        for (IV in PV.timeout && (jV.timeout = PV.timeout), jV.ontimeout = jV.onerror = function(VV) {
            VV.timeout = "timeout" == VV.type, fV(VV)
          }, jV.onabort = function(VV) {
            VV.aborted = !0, fV(VV)
          }, jV.open(VV, XV.href || XV), jV.onload = function() {
            for (gV = jV.getAllResponseHeaders().trim().split(/[\r\n]+/), tV(jV, jV); SV = gV.shift();) SV = SV.split(": "), jV.headers[SV.shift().toLowerCase()] = SV.join(": ");
            if ((SV = jV.headers["content-type"]) && ~SV.indexOf("application/json")) try {
              jV.data = JSON.parse(jV.data, PV.reviver)
            } catch (VV) {
              return tV(jV, VV), fV(VV)
            }(jV.status >= 400 ? fV : pV)(jV)
          }, typeof FormData < "u" && ZV instanceof FormData || ZV && "object" == typeof ZV && (cV["content-type"] = "application/json", ZV = JSON.stringify(ZV)), jV.withCredentials = !!PV.withCredentials, cV) jV.setRequestHeader(IV, cV[IV]);
        jV.send(ZV), PV.signal && PV.signal.addEventListener("abort", (function() {
          jV.abort()
        }))
      }))
    }
    PV.r(XV), PV.d(XV, {
      del: () => gV,
      get: () => fV,
      patch: () => SV,
      post: () => IV,
      put: () => jV,
      send: () => pV
    });
    var fV = pV.bind(pV, "GET"),
      IV = pV.bind(pV, "POST"),
      SV = pV.bind(pV, "PATCH"),
      gV = pV.bind(pV, "DELETE"),
      jV = pV.bind(pV, "PUT")
  },
  10992: (VV, XV, PV) => {
    var tV, pV, fV;
    PV.r(XV), PV.d(XV, {
      ALWAYS: () => RX,
      C1: () => UV,
      DECIMAL_FIT: () => AX,
      DECIMAL_ROUND: () => MX,
      Decoder: () => gX,
      Encoder: () => JX,
      FLOAT32_OPTIONS: () => kX,
      NEVER: () => NX,
      Packr: () => zX,
      RESERVE_START_SPACE: () => HX,
      RESET_BUFFER_MODE: () => xX,
      REUSE_BUFFER_MODE: () => yX,
      Unpackr: () => KV,
      addExtension: () => QX,
      clearSource: () => IX,
      decode: () => bX,
      decodeIter: () => mX,
      encode: () => GX,
      encodeIter: () => VP,
      isNativeAccelerationEnabled: () => oV,
      mapsAsObjects: () => PP,
      pack: () => qX,
      roundFloat32: () => sX,
      unpack: () => ZX,
      unpackMultiple: () => cX,
      useRecords: () => XP
    });
    try {
      tV = new TextDecoder
    } catch (tP) {}
    var IV = 0;
    const SV = [];
    var gV, jV, ZV, cV, bV, kV = SV,
      LV = 0,
      TV = {},
      wV = 0,
      nV = 0,
      eV = [],
      sV = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class YV {}
    const UV = new YV;
    UV.name = "MessagePack 0xC1";
    var CV, lV, EV, OV = !1,
      FV = 2;
    try {
      new Function("")
    } catch (tP) {
      FV = 1 / 0
    }
    class KV {
      constructor(VV) {
        VV && (!1 === VV.useRecords && void 0 === VV.mapsAsObjects && (VV.mapsAsObjects = !0), VV.sequential && !1 !== VV.trusted && (VV.trusted = !0, VV.structures || 0 == VV.useRecords || (VV.structures = [], VV.maxSharedStructures || (VV.maxSharedStructures = 0))), VV.structures ? VV.structures.sharedLength = VV.structures.length : VV.getStructures && ((VV.structures = []).uninitialized = !0, VV.structures.sharedLength = 0), VV.int64AsNumber && (VV.int64AsType = "number")), Object.assign(this, VV)
      }
      unpack(VV, XV) {
        if (pV) return fX((() => (IX(), this ? this.unpack(VV, XV) : KV.prototype.unpack.call(sV, VV, XV))));
        VV.buffer || VV.constructor !== ArrayBuffer || (VV = "undefined" !== typeof Buffer ? Buffer.from(VV) : new Uint8Array(VV)), "object" === typeof XV ? (fV = XV.end || VV.length, IV = XV.start || 0) : (IV = 0, fV = XV > -1 ? XV : VV.length), LV = 0, nV = 0, jV = null, kV = SV, ZV = null, pV = VV;
        try {
          bV = VV.dataView || (VV.dataView = new DataView(VV.buffer, VV.byteOffset, VV.byteLength))
        } catch (tP) {
          if (pV = null, VV instanceof Uint8Array) throw tP;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (VV && "object" == typeof VV ? VV.constructor.name : typeof VV))
        }
        if (this instanceof KV) {
          if (TV = this, this.structures) return gV = this.structures, rV(XV);
          (!gV || gV.length > 0) && (gV = [])
        } else TV = sV, (!gV || gV.length > 0) && (gV = []);
        return rV(XV)
      }
      unpackMultiple(VV, XV) {
        let PV, tV = 0;
        try {
          OV = !0;
          let pV = VV.length,
            fV = this ? this.unpack(VV, pV) : jX.unpack(VV, pV);
          if (!XV) {
            for (PV = [fV]; IV < pV;) tV = IV, PV.push(rV());
            return PV
          }
          if (!1 === XV(fV, tV, IV)) return;
          for (; IV < pV;)
            if (tV = IV, !1 === XV(rV(), tV, IV)) return
        } catch (tP) {
          throw tP.lastPosition = tV, tP.values = PV, tP
        } finally {
          OV = !1, IX()
        }
      }
      _mergeStructures(VV, XV) {
        lV && (VV = lV.call(this, VV)), VV = VV || [], Object.isFrozen(VV) && (VV = VV.map((VV => VV.slice(0))));
        for (let PV = 0, tV = VV.length; PV < tV; PV++) {
          let XV = VV[PV];
          XV && (XV.isShared = !0, PV >= 32 && (XV.highByte = PV - 32 >> 5))
        }
        VV.sharedLength = VV.length;
        for (let PV in XV || [])
          if (PV >= 0) {
            let tV = VV[PV],
              pV = XV[PV];
            pV && (tV && ((VV.restoreStructures || (VV.restoreStructures = []))[PV] = tV), VV[PV] = pV)
          } return this.structures = VV
      }
      decode(VV, XV) {
        return this.unpack(VV, XV)
      }
    }

    function rV(VV) {
      try {
        if (!TV.trusted && !OV) {
          let VV = gV.sharedLength || 0;
          VV < gV.length && (gV.length = VV)
        }
        let XV;
        if (TV.randomAccessStructure && pV[IV] < 64 && pV[IV] >= 32 && CV ? (XV = CV(pV, IV, fV, TV), pV = null, VV && VV.lazy || !XV || (XV = XV.toJSON()), IV = fV) : XV = dV(), ZV && (IV = ZV.postBundlePosition, ZV = null), OV && (gV.restoreStructures = null), IV == fV) gV && gV.restoreStructures && WV(), gV = null, pV = null, cV && (cV = null);
        else {
          if (IV > fV) throw new Error("Unexpected end of MessagePack data");
          if (!OV) {
            let VV;
            try {
              VV = JSON.stringify(XV, ((VV, XV) => "bigint" === typeof XV ? `${XV}n` : XV)).slice(0, 100)
            } catch (tP) {
              VV = "(JSON view not available " + tP + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + VV)
          }
        }
        return XV
      } catch (tP) {
        throw gV && gV.restoreStructures && WV(), IX(), (tP instanceof RangeError || tP.message.startsWith("Unexpected end of buffer") || IV > fV) && (tP.incomplete = !0), tP
      }
    }

    function WV() {
      for (let VV in gV.restoreStructures) gV[VV] = gV.restoreStructures[VV];
      gV.restoreStructures = null
    }

    function dV() {
      let VV = pV[IV++];
      if (VV < 160) {
        if (VV < 128) {
          if (VV < 64) return VV;
          {
            let XV = gV[63 & VV] || TV.getStructures && uV()[63 & VV];
            return XV ? (XV.read || (XV.read = iV(XV, 63 & VV)), XV.read()) : VV
          }
        }
        if (VV < 144) {
          if (VV -= 128, TV.mapsAsObjects) {
            let XV = {};
            for (let PV = 0; PV < VV; PV++) {
              let VV = HV();
              "__proto__" === VV && (VV = "__proto_"), XV[VV] = dV()
            }
            return XV
          } {
            let XV = new Map;
            for (let PV = 0; PV < VV; PV++) XV.set(dV(), dV());
            return XV
          }
        } {
          VV -= 144;
          let XV = new Array(VV);
          for (let PV = 0; PV < VV; PV++) XV[PV] = dV();
          return TV.freezeData ? Object.freeze(XV) : XV
        }
      }
      if (VV < 192) {
        let XV = VV - 160;
        if (nV >= IV) return jV.slice(IV - wV, (IV += XV) - wV);
        if (0 == nV && fV < 140) {
          let VV = XV < 16 ? RV(XV) : NV(XV);
          if (null != VV) return VV
        }
        return vV(XV)
      } {
        let XV;
        switch (VV) {
          case 192:
            return null;
          case 193:
            return ZV ? (XV = dV(), XV > 0 ? ZV[1].slice(ZV.position1, ZV.position1 += XV) : ZV[0].slice(ZV.position0, ZV.position0 -= XV)) : UV;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (XV = pV[IV++], void 0 === XV) throw new Error("Unexpected end of buffer");
            return AV(XV);
          case 197:
            return XV = bV.getUint16(IV), IV += 2, AV(XV);
          case 198:
            return XV = bV.getUint32(IV), IV += 4, AV(XV);
          case 199:
            return yV(pV[IV++]);
          case 200:
            return XV = bV.getUint16(IV), IV += 2, yV(XV);
          case 201:
            return XV = bV.getUint32(IV), IV += 4, yV(XV);
          case 202:
            if (XV = bV.getFloat32(IV), TV.useFloat32 > 2) {
              let VV = SX[(127 & pV[IV]) << 1 | pV[IV + 1] >> 7];
              return IV += 4, (VV * XV + (XV > 0 ? .5 : -.5) | 0) / VV
            }
            return IV += 4, XV;
          case 203:
            return XV = bV.getFloat64(IV), IV += 8, XV;
          case 204:
            return pV[IV++];
          case 205:
            return XV = bV.getUint16(IV), IV += 2, XV;
          case 206:
            return XV = bV.getUint32(IV), IV += 4, XV;
          case 207:
            return "number" === TV.int64AsType ? (XV = 4294967296 * bV.getUint32(IV), XV += bV.getUint32(IV + 4)) : "string" === TV.int64AsType ? XV = bV.getBigUint64(IV).toString() : "auto" === TV.int64AsType ? (XV = bV.getBigUint64(IV), XV <= BigInt(2) << BigInt(52) && (XV = Number(XV))) : XV = bV.getBigUint64(IV), IV += 8, XV;
          case 208:
            return bV.getInt8(IV++);
          case 209:
            return XV = bV.getInt16(IV), IV += 2, XV;
          case 210:
            return XV = bV.getInt32(IV), IV += 4, XV;
          case 211:
            return "number" === TV.int64AsType ? (XV = 4294967296 * bV.getInt32(IV), XV += bV.getUint32(IV + 4)) : "string" === TV.int64AsType ? XV = bV.getBigInt64(IV).toString() : "auto" === TV.int64AsType ? (XV = bV.getBigInt64(IV), XV >= BigInt(-2) << BigInt(52) && XV <= BigInt(2) << BigInt(52) && (XV = Number(XV))) : XV = bV.getBigInt64(IV), IV += 8, XV;
          case 212:
            if (XV = pV[IV++], 114 == XV) return VX(63 & pV[IV++]);
            {
              let VV = eV[XV];
              if (VV) return VV.read ? (IV++, VV.read(dV())) : VV.noBuffer ? (IV++, VV()) : VV(pV.subarray(IV, ++IV));
              throw new Error("Unknown extension " + XV)
            }
          case 213:
            return XV = pV[IV], 114 == XV ? (IV++, VX(63 & pV[IV++], pV[IV++])) : yV(2);
          case 214:
            return yV(4);
          case 215:
            return yV(8);
          case 216:
            return yV(16);
          case 217:
            return XV = pV[IV++], nV >= IV ? jV.slice(IV - wV, (IV += XV) - wV) : DV(XV);
          case 218:
            return XV = bV.getUint16(IV), nV >= (IV += 2) ? jV.slice(IV - wV, (IV += XV) - wV) : BV(XV);
          case 219:
            return XV = bV.getUint32(IV), nV >= (IV += 4) ? jV.slice(IV - wV, (IV += XV) - wV) : QV(XV);
          case 220:
            return XV = bV.getUint16(IV), IV += 2, qV(XV);
          case 221:
            return XV = bV.getUint32(IV), IV += 4, qV(XV);
          case 222:
            return XV = bV.getUint16(IV), IV += 2, GV(XV);
          case 223:
            return XV = bV.getUint32(IV), IV += 4, GV(XV);
          default:
            if (VV >= 224) return VV - 256;
            if (void 0 === VV) {
              let VV = new Error("Unexpected end of MessagePack data");
              throw VV.incomplete = !0, VV
            }
            throw new Error("Unknown MessagePack token " + VV)
        }
      }
    }
    const aV = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function iV(VV, XV) {
      function PV() {
        if (PV.count++ > FV) {
          let PV = VV.read = new Function("r", "return function(){return " + (TV.freezeData ? "Object.freeze" : "") + "({" + VV.map((VV => "__proto__" === VV ? "__proto_:r()" : aV.test(VV) ? VV + ":r()" : "[" + JSON.stringify(VV) + "]:r()")).join(",") + "})}")(dV);
          return 0 === VV.highByte && (VV.read = zV(XV, VV.read)), PV()
        }
        let tV = {};
        for (let XV = 0, PV = VV.length; XV < PV; XV++) {
          let PV = VV[XV];
          "__proto__" === PV && (PV = "__proto_"), tV[PV] = dV()
        }
        return TV.freezeData ? Object.freeze(tV) : tV
      }
      return PV.count = 0, 0 === VV.highByte ? zV(XV, PV) : PV
    }
    const zV = (VV, XV) => function() {
      let PV = pV[IV++];
      if (0 === PV) return XV();
      let tV = VV < 32 ? -(VV + (PV << 5)) : VV + (PV << 5),
        fV = gV[tV] || uV()[tV];
      if (!fV) throw new Error("Record id is not defined for " + tV);
      return fV.read || (fV.read = iV(fV, VV)), fV.read()
    };

    function uV() {
      let VV = fX((() => (pV = null, TV.getStructures())));
      return gV = TV._mergeStructures(VV, gV)
    }
    var vV = hV,
      DV = hV,
      BV = hV,
      QV = hV;
    let oV = !1;

    function hV(VV) {
      let XV;
      if (VV < 16 && (XV = RV(VV))) return XV;
      if (VV > 64 && tV) return tV.decode(pV.subarray(IV, IV += VV));
      const PV = IV + VV,
        fV = [];
      for (XV = ""; IV < PV;) {
        const VV = pV[IV++];
        if (0 === (128 & VV)) fV.push(VV);
        else if (192 === (224 & VV)) {
          const XV = 63 & pV[IV++];
          fV.push((31 & VV) << 6 | XV)
        } else if (224 === (240 & VV)) {
          const XV = 63 & pV[IV++],
            PV = 63 & pV[IV++];
          fV.push((31 & VV) << 12 | XV << 6 | PV)
        } else if (240 === (248 & VV)) {
          let XV = (7 & VV) << 18 | (63 & pV[IV++]) << 12 | (63 & pV[IV++]) << 6 | 63 & pV[IV++];
          XV > 65535 && (XV -= 65536, fV.push(XV >>> 10 & 1023 | 55296), XV = 56320 | 1023 & XV), fV.push(XV)
        } else fV.push(VV);
        fV.length >= 4096 && (XV += JV.apply(String, fV), fV.length = 0)
      }
      return fV.length > 0 && (XV += JV.apply(String, fV)), XV
    }

    function qV(VV) {
      let XV = new Array(VV);
      for (let PV = 0; PV < VV; PV++) XV[PV] = dV();
      return TV.freezeData ? Object.freeze(XV) : XV
    }

    function GV(VV) {
      if (TV.mapsAsObjects) {
        let XV = {};
        for (let PV = 0; PV < VV; PV++) {
          let VV = HV();
          "__proto__" === VV && (VV = "__proto_"), XV[VV] = dV()
        }
        return XV
      } {
        let XV = new Map;
        for (let PV = 0; PV < VV; PV++) XV.set(dV(), dV());
        return XV
      }
    }
    var JV = String.fromCharCode;

    function NV(VV) {
      let XV = IV,
        PV = new Array(VV);
      for (let tV = 0; tV < VV; tV++) {
        const VV = pV[IV++];
        if ((128 & VV) > 0) return void(IV = XV);
        PV[tV] = VV
      }
      return JV.apply(String, PV)
    }

    function RV(VV) {
      if (VV < 4) {
        if (VV < 2) {
          if (0 === VV) return "";
          {
            let VV = pV[IV++];
            return (128 & VV) > 1 ? void(IV -= 1) : JV(VV)
          }
        } {
          let XV = pV[IV++],
            PV = pV[IV++];
          if ((128 & XV) > 0 || (128 & PV) > 0) return void(IV -= 2);
          if (VV < 3) return JV(XV, PV);
          let tV = pV[IV++];
          return (128 & tV) > 0 ? void(IV -= 3) : JV(XV, PV, tV)
        }
      } {
        let XV = pV[IV++],
          PV = pV[IV++],
          tV = pV[IV++],
          fV = pV[IV++];
        if ((128 & XV) > 0 || (128 & PV) > 0 || (128 & tV) > 0 || (128 & fV) > 0) return void(IV -= 4);
        if (VV < 6) {
          if (4 === VV) return JV(XV, PV, tV, fV);
          {
            let VV = pV[IV++];
            return (128 & VV) > 0 ? void(IV -= 5) : JV(XV, PV, tV, fV, VV)
          }
        }
        if (VV < 8) {
          let SV = pV[IV++],
            gV = pV[IV++];
          if ((128 & SV) > 0 || (128 & gV) > 0) return void(IV -= 6);
          if (VV < 7) return JV(XV, PV, tV, fV, SV, gV);
          let jV = pV[IV++];
          return (128 & jV) > 0 ? void(IV -= 7) : JV(XV, PV, tV, fV, SV, gV, jV)
        } {
          let SV = pV[IV++],
            gV = pV[IV++],
            jV = pV[IV++],
            ZV = pV[IV++];
          if ((128 & SV) > 0 || (128 & gV) > 0 || (128 & jV) > 0 || (128 & ZV) > 0) return void(IV -= 8);
          if (VV < 10) {
            if (8 === VV) return JV(XV, PV, tV, fV, SV, gV, jV, ZV);
            {
              let VV = pV[IV++];
              return (128 & VV) > 0 ? void(IV -= 9) : JV(XV, PV, tV, fV, SV, gV, jV, ZV, VV)
            }
          }
          if (VV < 12) {
            let cV = pV[IV++],
              bV = pV[IV++];
            if ((128 & cV) > 0 || (128 & bV) > 0) return void(IV -= 10);
            if (VV < 11) return JV(XV, PV, tV, fV, SV, gV, jV, ZV, cV, bV);
            let kV = pV[IV++];
            return (128 & kV) > 0 ? void(IV -= 11) : JV(XV, PV, tV, fV, SV, gV, jV, ZV, cV, bV, kV)
          } {
            let cV = pV[IV++],
              bV = pV[IV++],
              kV = pV[IV++],
              LV = pV[IV++];
            if ((128 & cV) > 0 || (128 & bV) > 0 || (128 & kV) > 0 || (128 & LV) > 0) return void(IV -= 12);
            if (VV < 14) {
              if (12 === VV) return JV(XV, PV, tV, fV, SV, gV, jV, ZV, cV, bV, kV, LV);
              {
                let VV = pV[IV++];
                return (128 & VV) > 0 ? void(IV -= 13) : JV(XV, PV, tV, fV, SV, gV, jV, ZV, cV, bV, kV, LV, VV)
              }
            } {
              let TV = pV[IV++],
                wV = pV[IV++];
              if ((128 & TV) > 0 || (128 & wV) > 0) return void(IV -= 14);
              if (VV < 15) return JV(XV, PV, tV, fV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV);
              let nV = pV[IV++];
              return (128 & nV) > 0 ? void(IV -= 15) : JV(XV, PV, tV, fV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV, nV)
            }
          }
        }
      }
    }

    function MV() {
      let VV, XV = pV[IV++];
      if (XV < 192) VV = XV - 160;
      else switch (XV) {
        case 217:
          VV = pV[IV++];
          break;
        case 218:
          VV = bV.getUint16(IV), IV += 2;
          break;
        case 219:
          VV = bV.getUint32(IV), IV += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return hV(VV)
    }

    function AV(VV) {
      return TV.copyBuffers ? Uint8Array.prototype.slice.call(pV, IV, IV += VV) : pV.subarray(IV, IV += VV)
    }

    function yV(VV) {
      let XV = pV[IV++];
      if (eV[XV]) {
        let PV;
        return eV[XV](pV.subarray(IV, PV = IV += VV), (VV => {
          IV = VV;
          try {
            return dV()
          } finally {
            IV = PV
          }
        }))
      }
      throw new Error("Unknown extension type " + XV)
    }
    var xV = new Array(4096);

    function HV() {
      let VV = pV[IV++];
      if (!(VV >= 160 && VV < 192)) return IV--, mV(dV());
      if (VV -= 160, nV >= IV) return jV.slice(IV - wV, (IV += VV) - wV);
      if (!(0 == nV && fV < 180)) return vV(VV);
      let XV, PV = 4095 & (VV << 5 ^ (VV > 1 ? bV.getUint16(IV) : VV > 0 ? pV[IV] : 0)),
        tV = xV[PV],
        SV = IV,
        gV = IV + VV - 3,
        ZV = 0;
      if (tV && tV.bytes == VV) {
        for (; SV < gV;) {
          if (XV = bV.getUint32(SV), XV != tV[ZV++]) {
            SV = 1879048192;
            break
          }
          SV += 4
        }
        for (gV += 3; SV < gV;)
          if (XV = pV[SV++], XV != tV[ZV++]) {
            SV = 1879048192;
            break
          } if (SV === gV) return IV = SV, tV.string;
        gV -= 3, SV = IV
      }
      for (tV = [], xV[PV] = tV, tV.bytes = VV; SV < gV;) XV = bV.getUint32(SV), tV.push(XV), SV += 4;
      for (gV += 3; SV < gV;) XV = pV[SV++], tV.push(XV);
      let cV = VV < 16 ? RV(VV) : NV(VV);
      return tV.string = null != cV ? cV : vV(VV)
    }

    function mV(VV) {
      if ("string" === typeof VV) return VV;
      if ("number" === typeof VV || "boolean" === typeof VV || "bigint" === typeof VV) return VV.toString();
      if (null == VV) return VV + "";
      if (TV.allowArraysInMapKeys && Array.isArray(VV) && VV.flat().every((VV => ["string", "number", "boolean", "bigint"].includes(typeof VV)))) return VV.flat().toString();
      throw new Error("Invalid property type for record: " + typeof VV)
    }
    const VX = (VV, XV) => {
      let PV = dV().map(mV),
        tV = VV;
      void 0 !== XV && (VV = VV < 32 ? -((XV << 5) + VV) : (XV << 5) + VV, PV.highByte = XV);
      let pV = gV[VV];
      return pV && (pV.isShared || OV) && ((gV.restoreStructures || (gV.restoreStructures = []))[VV] = pV), gV[VV] = PV, PV.read = iV(PV, tV), PV.read()
    };
    eV[0] = () => {}, eV[0].noBuffer = !0, eV[66] = VV => {
      let XV = VV.length,
        PV = BigInt(128 & VV[0] ? VV[0] - 256 : VV[0]);
      for (let tV = 1; tV < XV; tV++) PV <<= BigInt(8), PV += BigInt(VV[tV]);
      return PV
    };
    let XX = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    eV[101] = () => {
      let VV = dV();
      return (XX[VV[0]] || Error)(VV[1], {
        cause: VV[2]
      })
    }, eV[105] = VV => {
      if (!1 === TV.structuredClone) throw new Error("Structured clone extension is disabled");
      let XV = bV.getUint32(IV - 4);
      cV || (cV = new Map);
      let PV, tV = pV[IV];
      PV = tV >= 144 && tV < 160 || 220 == tV || 221 == tV ? [] : {};
      let fV = {
        target: PV
      };
      cV.set(XV, fV);
      let SV = dV();
      return fV.used ? Object.assign(PV, SV) : (fV.target = SV, SV)
    }, eV[112] = VV => {
      if (!1 === TV.structuredClone) throw new Error("Structured clone extension is disabled");
      let XV = bV.getUint32(IV - 4),
        PV = cV.get(XV);
      return PV.used = !0, PV.target
    }, eV[115] = () => new Set(dV());
    const PX = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((VV => VV + "Array"));
    let tX = "object" === typeof globalThis ? globalThis : window;
    eV[116] = VV => {
      let XV = VV[0],
        PV = PX[XV];
      if (!PV) {
        if (16 === XV) {
          let XV = new ArrayBuffer(VV.length - 1);
          return new Uint8Array(XV).set(VV.subarray(1)), XV
        }
        throw new Error("Could not find typed array for code " + XV)
      }
      return new tX[PV](Uint8Array.prototype.slice.call(VV, 1).buffer)
    }, eV[120] = () => {
      let VV = dV();
      return new RegExp(VV[0], VV[1])
    };
    const pX = [];

    function fX(VV) {
      EV && EV();
      let XV = fV,
        PV = IV,
        tV = LV,
        SV = wV,
        eV = nV,
        sV = jV,
        YV = kV,
        UV = cV,
        CV = ZV,
        lV = new Uint8Array(pV.slice(0, fV)),
        FV = gV,
        KV = gV.slice(0, gV.length),
        rV = TV,
        WV = OV,
        dV = VV();
      return fV = XV, IV = PV, LV = tV, wV = SV, nV = eV, jV = sV, kV = YV, cV = UV, ZV = CV, pV = lV, OV = WV, (gV = FV).splice(0, gV.length, ...KV), TV = rV, bV = new DataView(pV.buffer, pV.byteOffset, pV.byteLength), dV
    }

    function IX() {
      pV = null, cV = null, gV = null
    }
    eV[98] = VV => {
      let XV = (VV[0] << 24) + (VV[1] << 16) + (VV[2] << 8) + VV[3],
        PV = IV;
      return IV += XV - VV.length, ZV = pX, (ZV = [MV(), MV()]).position0 = 0, ZV.position1 = 0, ZV.postBundlePosition = IV, IV = PV, dV()
    }, eV[255] = VV => 4 == VV.length ? new Date(1e3 * (16777216 * VV[0] + (VV[1] << 16) + (VV[2] << 8) + VV[3])) : 8 == VV.length ? new Date(((VV[0] << 22) + (VV[1] << 14) + (VV[2] << 6) + (VV[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & VV[3]) + 16777216 * VV[4] + (VV[5] << 16) + (VV[6] << 8) + VV[7])) : 12 == VV.length ? new Date(((VV[0] << 24) + (VV[1] << 16) + (VV[2] << 8) + VV[3]) / 1e6 + 1e3 * ((128 & VV[4] ? -281474976710656 : 0) + 1099511627776 * VV[6] + 4294967296 * VV[7] + 16777216 * VV[8] + (VV[9] << 16) + (VV[10] << 8) + VV[11])) : new Date("invalid");
    const SX = new Array(147);
    for (let pP = 0; pP < 256; pP++) SX[pP] = +("1e" + Math.floor(45.15 - .30103 * pP));
    const gX = KV;
    var jX = new KV({
      useRecords: !1
    });
    const ZX = jX.unpack,
      cX = jX.unpackMultiple,
      bX = jX.unpack,
      kX = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let LX, TX, wX, nX = new Float32Array(1),
      eX = new Uint8Array(nX.buffer, 0, 4);

    function sX(VV) {
      nX[0] = VV;
      let XV = SX[(127 & eX[3]) << 1 | eX[2] >> 7];
      return (XV * VV + (VV > 0 ? .5 : -.5) | 0) / XV
    }
    try {
      LX = new TextEncoder
    } catch (tP) {}
    const YX = "undefined" !== typeof Buffer,
      UX = YX ? function(VV) {
        return Buffer.allocUnsafeSlow(VV)
      } : Uint8Array,
      CX = YX ? Buffer : Uint8Array,
      lX = YX ? 4294967296 : 2144337920;
    let EX, OX, FX, KX, rX, WX = 0,
      dX = null;
    const aX = /[\u0080-\uFFFF]/,
      iX = Symbol("record-id");
    class zX extends KV {
      constructor(VV) {
        let XV, PV, tV, pV;
        super(VV), this.offset = 0;
        let fV = CX.prototype.utf8Write ? function(VV, XV) {
            return EX.utf8Write(VV, XV, EX.byteLength - XV)
          } : !(!LX || !LX.encodeInto) && function(VV, XV) {
            return LX.encodeInto(VV, EX.subarray(XV)).written
          },
          IV = this;
        VV || (VV = {});
        let SV = VV && VV.sequential,
          gV = VV.structures || VV.saveStructures,
          jV = VV.maxSharedStructures;
        if (null == jV && (jV = gV ? 32 : 0), jV > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        VV.structuredClone && void 0 == VV.moreTypes && (this.moreTypes = !0);
        let ZV = VV.maxOwnStructures;
        null == ZV && (ZV = gV ? 32 : 64), this.structures || 0 == VV.useRecords || (this.structures = []);
        let cV = jV > 32 || ZV + jV > 64,
          bV = jV + 64,
          kV = jV + ZV + 64;
        if (kV > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let LV = [],
          TV = 0,
          wV = 0;
        this.pack = this.encode = function(VV, fV) {
          if (EX || (EX = new UX(8192), FX = EX.dataView || (EX.dataView = new DataView(EX.buffer, 0, 8192)), WX = 0), KX = EX.length - 10, KX - WX < 2048 ? (EX = new UX(EX.length), FX = EX.dataView || (EX.dataView = new DataView(EX.buffer, 0, EX.length)), KX = EX.length - 10, WX = 0) : WX = WX + 7 & 2147483640, XV = WX, fV & HX && (WX += 255 & fV), pV = IV.structuredClone ? new Map : null, IV.bundleStrings && "string" !== typeof VV ? (dX = [], dX.size = 1 / 0) : dX = null, tV = IV.structures, tV) {
            tV.uninitialized && (tV = IV._mergeStructures(IV.getStructures()));
            let VV = tV.sharedLength || 0;
            if (VV > jV) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + tV.sharedLength);
            if (!tV.transitions) {
              tV.transitions = Object.create(null);
              for (let XV = 0; XV < VV; XV++) {
                let VV = tV[XV];
                if (!VV) continue;
                let PV, pV = tV.transitions;
                for (let XV = 0, tV = VV.length; XV < tV; XV++) {
                  let tV = VV[XV];
                  PV = pV[tV], PV || (PV = pV[tV] = Object.create(null)), pV = PV
                }
                pV[iX] = XV + 64
              }
              this.lastNamedStructuresLength = VV
            }
            SV || (tV.nextId = VV + 64)
          }
          let gV;
          PV && (PV = !1);
          try {
            IV.randomAccessStructure && VV && VV.constructor && VV.constructor === Object ? KV(VV) : sV(VV);
            let PV = dX;
            if (dX && BX(XV, sV, 0), pV && pV.idsToInsert) {
              let VV = pV.idsToInsert.sort(((VV, XV) => VV.offset > XV.offset ? 1 : -1)),
                tV = VV.length,
                fV = -1;
              for (; PV && tV > 0;) {
                let pV = VV[--tV].offset + XV;
                pV < PV.stringsPosition + XV && -1 === fV && (fV = 0), pV > PV.position + XV ? fV >= 0 && (fV += 6) : (fV >= 0 && (FX.setUint32(PV.position + XV, FX.getUint32(PV.position + XV) + fV), fV = -1), PV = PV.previous, tV++)
              }
              fV >= 0 && PV && FX.setUint32(PV.position + XV, FX.getUint32(PV.position + XV) + fV), WX += 6 * VV.length, WX > KX && EV(WX), IV.offset = WX;
              let SV = function(VV, XV) {
                let PV, tV = 6 * XV.length,
                  pV = VV.length - tV;
                for (; PV = XV.pop();) {
                  let XV = PV.offset,
                    fV = PV.id;
                  VV.copyWithin(XV + tV, XV, pV), tV -= 6;
                  let IV = XV + tV;
                  VV[IV++] = 214, VV[IV++] = 105, VV[IV++] = fV >> 24, VV[IV++] = fV >> 16 & 255, VV[IV++] = fV >> 8 & 255, VV[IV++] = 255 & fV, pV = XV
                }
                return VV
              }(EX.subarray(XV, WX), VV);
              return pV = null, SV
            }
            return IV.offset = WX, fV & yX ? (EX.start = XV, EX.end = WX, EX) : EX.subarray(XV, WX)
          } catch (tP) {
            throw gV = tP, tP
          } finally {
            if (tV && (nV(), PV && IV.saveStructures)) {
              let PV = tV.sharedLength || 0,
                pV = EX.subarray(XV, WX),
                SV = oX(tV, IV);
              if (!gV) return !1 === IV.saveStructures(SV, SV.isCompatible) ? IV.pack(VV, fV) : (IV.lastNamedStructuresLength = PV, EX.length > 1073741824 && (EX = null), pV)
            }
            EX.length > 1073741824 && (EX = null), fV & xX && (WX = XV)
          }
        };
        const nV = () => {
            wV < 10 && wV++;
            let VV = tV.sharedLength || 0;
            if (tV.length > VV && !SV && (tV.length = VV), TV > 1e4) tV.transitions = null, wV = 0, TV = 0, LV.length > 0 && (LV = []);
            else if (LV.length > 0 && !SV) {
              for (let VV = 0, XV = LV.length; VV < XV; VV++) LV[VV][iX] = 0;
              LV = []
            }
          },
          eV = VV => {
            var XV = VV.length;
            XV < 16 ? EX[WX++] = 144 | XV : XV < 65536 ? (EX[WX++] = 220, EX[WX++] = XV >> 8, EX[WX++] = 255 & XV) : (EX[WX++] = 221, FX.setUint32(WX, XV), WX += 4);
            for (let PV = 0; PV < XV; PV++) sV(VV[PV])
          },
          sV = VV => {
            WX > KX && (EX = EV(WX));
            var PV, tV = typeof VV;
            if ("string" === tV) {
              let tV, pV = VV.length;
              if (dX && pV >= 4 && pV < 4096) {
                if ((dX.size += pV) > 21760) {
                  let VV, PV, tV = (dX[0] ? 3 * dX[0].length + dX[1].length : 0) + 10;
                  WX + tV > KX && (EX = EV(WX + tV)), dX.position ? (PV = dX, EX[WX] = 200, WX += 3, EX[WX++] = 98, VV = WX - XV, WX += 4, BX(XV, sV, 0), FX.setUint16(VV + XV - 3, WX - XV - VV)) : (EX[WX++] = 214, EX[WX++] = 98, VV = WX - XV, WX += 4), dX = ["", ""], dX.previous = PV, dX.size = 0, dX.position = VV
                }
                let PV = aX.test(VV);
                return dX[PV ? 0 : 1] += VV, EX[WX++] = 193, void sV(PV ? -pV : pV)
              }
              tV = pV < 32 ? 1 : pV < 256 ? 2 : pV < 65536 ? 3 : 5;
              let IV = 3 * pV;
              if (WX + IV > KX && (EX = EV(WX + IV)), pV < 64 || !fV) {
                let XV, fV, IV, SV = WX + tV;
                for (XV = 0; XV < pV; XV++) fV = VV.charCodeAt(XV), fV < 128 ? EX[SV++] = fV : fV < 2048 ? (EX[SV++] = fV >> 6 | 192, EX[SV++] = 63 & fV | 128) : 55296 === (64512 & fV) && 56320 === (64512 & (IV = VV.charCodeAt(XV + 1))) ? (fV = 65536 + ((1023 & fV) << 10) + (1023 & IV), XV++, EX[SV++] = fV >> 18 | 240, EX[SV++] = fV >> 12 & 63 | 128, EX[SV++] = fV >> 6 & 63 | 128, EX[SV++] = 63 & fV | 128) : (EX[SV++] = fV >> 12 | 224, EX[SV++] = fV >> 6 & 63 | 128, EX[SV++] = 63 & fV | 128);
                PV = SV - WX - tV
              } else PV = fV(VV, WX + tV);
              PV < 32 ? EX[WX++] = 160 | PV : PV < 256 ? (tV < 2 && EX.copyWithin(WX + 2, WX + 1, WX + 1 + PV), EX[WX++] = 217, EX[WX++] = PV) : PV < 65536 ? (tV < 3 && EX.copyWithin(WX + 3, WX + 2, WX + 2 + PV), EX[WX++] = 218, EX[WX++] = PV >> 8, EX[WX++] = 255 & PV) : (tV < 5 && EX.copyWithin(WX + 5, WX + 3, WX + 3 + PV), EX[WX++] = 219, FX.setUint32(WX, PV), WX += 4), WX += PV
            } else if ("number" === tV)
              if (VV >>> 0 === VV) VV < 32 || VV < 128 && !1 === this.useRecords || VV < 64 && !this.randomAccessStructure ? EX[WX++] = VV : VV < 256 ? (EX[WX++] = 204, EX[WX++] = VV) : VV < 65536 ? (EX[WX++] = 205, EX[WX++] = VV >> 8, EX[WX++] = 255 & VV) : (EX[WX++] = 206, FX.setUint32(WX, VV), WX += 4);
              else if ((VV | 0) === VV) VV >= -32 ? EX[WX++] = 256 + VV : VV >= -128 ? (EX[WX++] = 208, EX[WX++] = VV + 256) : VV >= -32768 ? (EX[WX++] = 209, FX.setInt16(WX, VV), WX += 2) : (EX[WX++] = 210, FX.setInt32(WX, VV), WX += 4);
            else {
              let XV;
              if ((XV = this.useFloat32) > 0 && VV < 4294967296 && VV >= -2147483648) {
                let PV;
                if (EX[WX++] = 202, FX.setFloat32(WX, VV), XV < 4 || ((PV = VV * SX[(127 & EX[WX]) << 1 | EX[WX + 1] >> 7]) | 0) === PV) return void(WX += 4);
                WX--
              }
              EX[WX++] = 203, FX.setFloat64(WX, VV), WX += 8
            } else if ("object" === tV || "function" === tV)
              if (VV) {
                if (pV) {
                  let PV = pV.get(VV);
                  if (PV) {
                    if (!PV.id) {
                      let VV = pV.idsToInsert || (pV.idsToInsert = []);
                      PV.id = VV.push(PV)
                    }
                    return EX[WX++] = 214, EX[WX++] = 112, FX.setUint32(WX, PV.id), void(WX += 4)
                  }
                  pV.set(VV, {
                    offset: WX - XV
                  })
                }
                let fV = VV.constructor;
                if (fV === Object) lV(VV);
                else if (fV === Array) eV(VV);
                else if (fV === Map)
                  if (this.mapAsEmptyObject) EX[WX++] = 128;
                  else {
                    (PV = VV.size) < 16 ? EX[WX++] = 128 | PV : PV < 65536 ? (EX[WX++] = 222, EX[WX++] = PV >> 8, EX[WX++] = 255 & PV) : (EX[WX++] = 223, FX.setUint32(WX, PV), WX += 4);
                    for (let [XV, PV] of VV) sV(XV), sV(PV)
                  }
                else {
                  for (let XV = 0, PV = TX.length; XV < PV; XV++) {
                    if (VV instanceof wX[XV]) {
                      let PV = TX[XV];
                      if (PV.write) {
                        PV.type && (EX[WX++] = 212, EX[WX++] = PV.type, EX[WX++] = 0);
                        let XV = PV.write.call(this, VV);
                        return void(XV === VV ? Array.isArray(VV) ? eV(VV) : lV(VV) : sV(XV))
                      }
                      let tV, pV = EX,
                        fV = FX,
                        IV = WX;
                      EX = null;
                      try {
                        tV = PV.pack.call(this, VV, (VV => (EX = pV, pV = null, WX += VV, WX > KX && EV(WX), {
                          target: EX,
                          targetView: FX,
                          position: WX - VV
                        })), sV)
                      } finally {
                        pV && (EX = pV, FX = fV, WX = IV, KX = EX.length - 10)
                      }
                      return void(tV && (tV.length + WX > KX && EV(tV.length + WX), WX = DX(tV, EX, WX, PV.type)))
                    }
                  }
                  if (Array.isArray(VV)) eV(VV);
                  else {
                    if (VV.toJSON) {
                      const XV = VV.toJSON();
                      if (XV !== VV) return sV(XV)
                    }
                    if ("function" === tV) return sV(this.writeFunction && this.writeFunction(VV));
                    lV(VV)
                  }
                }
              } else EX[WX++] = 192;
            else if ("boolean" === tV) EX[WX++] = VV ? 195 : 194;
            else if ("bigint" === tV) {
              if (VV < BigInt(1) << BigInt(63) && VV >= -(BigInt(1) << BigInt(63))) EX[WX++] = 211, FX.setBigInt64(WX, VV);
              else if (VV < BigInt(1) << BigInt(64) && VV > 0) EX[WX++] = 207, FX.setBigUint64(WX, VV);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return sV(VV.toString());
                  if (this.useBigIntExtension && VV < BigInt(2) ** BigInt(1023) && VV > -(BigInt(2) ** BigInt(1023))) {
                    EX[WX++] = 199, WX++, EX[WX++] = 66;
                    let XV, PV = [];
                    do {
                      let tV = VV & BigInt(255);
                      XV = (tV & BigInt(128)) === (VV < BigInt(0) ? BigInt(128) : BigInt(0)), PV.push(tV), VV >>= BigInt(8)
                    } while (VV !== BigInt(0) && VV !== BigInt(-1) || !XV);
                    EX[WX - 2] = PV.length;
                    for (let VV = PV.length; VV > 0;) EX[WX++] = Number(PV[--VV]);
                    return
                  }
                  throw new RangeError(VV + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                EX[WX++] = 203, FX.setFloat64(WX, Number(VV))
              }
              WX += 8
            } else {
              if ("undefined" !== tV) throw new Error("Unknown type: " + tV);
              this.encodeUndefinedAsNil ? EX[WX++] = 192 : (EX[WX++] = 212, EX[WX++] = 0, EX[WX++] = 0)
            }
          },
          YV = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? VV => {
            let XV;
            if (this.skipValues) {
              XV = [];
              for (let PV in VV) "function" === typeof VV.hasOwnProperty && !VV.hasOwnProperty(PV) || this.skipValues.includes(VV[PV]) || XV.push(PV)
            } else XV = Object.keys(VV);
            let PV, tV = XV.length;
            if (tV < 16 ? EX[WX++] = 128 | tV : tV < 65536 ? (EX[WX++] = 222, EX[WX++] = tV >> 8, EX[WX++] = 255 & tV) : (EX[WX++] = 223, FX.setUint32(WX, tV), WX += 4), this.coercibleKeyAsNumber)
              for (let pV = 0; pV < tV; pV++) {
                PV = XV[pV];
                let tV = Number(PV);
                sV(isNaN(tV) ? PV : tV), sV(VV[PV])
              } else
                for (let pV = 0; pV < tV; pV++) sV(PV = XV[pV]), sV(VV[PV])
          } : VV => {
            EX[WX++] = 222;
            let PV = WX - XV;
            WX += 2;
            let tV = 0;
            for (let XV in VV)("function" !== typeof VV.hasOwnProperty || VV.hasOwnProperty(XV)) && (sV(XV), sV(VV[XV]), tV++);
            if (tV > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            EX[PV++ + XV] = tV >> 8, EX[PV + XV] = 255 & tV
          },
          UV = !1 === this.useRecords ? YV : VV.progressiveRecords && !cV ? VV => {
            let PV, pV, fV = tV.transitions || (tV.transitions = Object.create(null)),
              IV = WX++ - XV;
            for (let SV in VV)
              if ("function" !== typeof VV.hasOwnProperty || VV.hasOwnProperty(SV)) {
                if (PV = fV[SV], PV) fV = PV;
                else {
                  let gV = Object.keys(VV),
                    jV = fV;
                  fV = tV.transitions;
                  let ZV = 0;
                  for (let VV = 0, XV = gV.length; VV < XV; VV++) {
                    let XV = gV[VV];
                    PV = fV[XV], PV || (PV = fV[XV] = Object.create(null), ZV++), fV = PV
                  }
                  IV + XV + 1 == WX ? (WX--, OV(fV, gV, ZV)) : FV(fV, gV, IV, ZV), pV = !0, fV = jV[SV]
                }
                sV(VV[SV])
              } if (!pV) {
              let PV = fV[iX];
              PV ? EX[IV + XV] = PV : FV(fV, Object.keys(VV), IV, 0)
            }
          } : VV => {
            let XV, PV = tV.transitions || (tV.transitions = Object.create(null)),
              pV = 0;
            for (let tV in VV)("function" !== typeof VV.hasOwnProperty || VV.hasOwnProperty(tV)) && (XV = PV[tV], XV || (XV = PV[tV] = Object.create(null), pV++), PV = XV);
            let fV = PV[iX];
            fV ? fV >= 96 && cV ? (EX[WX++] = 96 + (31 & (fV -= 96)), EX[WX++] = fV >> 5) : EX[WX++] = fV : OV(PV, PV.__keys__ || Object.keys(VV), pV);
            for (let tV in VV)("function" !== typeof VV.hasOwnProperty || VV.hasOwnProperty(tV)) && sV(VV[tV])
          },
          CV = "function" == typeof this.useRecords && this.useRecords,
          lV = CV ? VV => {
            CV(VV) ? UV(VV) : YV(VV)
          } : UV,
          EV = VV => {
            let PV;
            if (VV > 16777216) {
              if (VV - XV > lX) throw new Error("Packed buffer would be larger than maximum buffer size");
              PV = Math.min(lX, 4096 * Math.round(Math.max((VV - XV) * (VV > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else PV = 1 + (Math.max(VV - XV << 2, EX.length - 1) >> 12) << 12;
            let tV = new UX(PV);
            return FX = tV.dataView || (tV.dataView = new DataView(tV.buffer, 0, PV)), VV = Math.min(VV, EX.length), EX.copy ? EX.copy(tV, 0, XV, VV) : tV.set(EX.slice(XV, VV)), WX -= XV, XV = 0, KX = tV.length - 10, EX = tV
          },
          OV = (VV, XV, pV) => {
            let fV = tV.nextId;
            fV || (fV = 64), fV < bV && this.shouldShareStructure && !this.shouldShareStructure(XV) ? (fV = tV.nextOwnId, fV < kV || (fV = bV), tV.nextOwnId = fV + 1) : (fV >= kV && (fV = bV), tV.nextId = fV + 1);
            let IV = XV.highByte = fV >= 96 && cV ? fV - 96 >> 5 : -1;
            VV[iX] = fV, VV.__keys__ = XV, tV[fV - 64] = XV, fV < bV ? (XV.isShared = !0, tV.sharedLength = fV - 63, PV = !0, IV >= 0 ? (EX[WX++] = 96 + (31 & fV), EX[WX++] = IV) : EX[WX++] = fV) : (IV >= 0 ? (EX[WX++] = 213, EX[WX++] = 114, EX[WX++] = 96 + (31 & fV), EX[WX++] = IV) : (EX[WX++] = 212, EX[WX++] = 114, EX[WX++] = fV), pV && (TV += wV * pV), LV.length >= ZV && (LV.shift()[iX] = 0), LV.push(VV), sV(XV))
          },
          FV = (VV, PV, tV, pV) => {
            let fV = EX,
              IV = WX,
              SV = KX,
              gV = XV;
            EX = OX, WX = 0, XV = 0, EX || (OX = EX = new UX(8192)), KX = EX.length - 10, OV(VV, PV, pV), OX = EX;
            let jV = WX;
            if (EX = fV, WX = IV, KX = SV, XV = gV, jV > 1) {
              let VV = WX + jV - 1;
              VV > KX && EV(VV);
              let PV = tV + XV;
              EX.copyWithin(PV + jV, PV + 1, WX), EX.set(OX.slice(0, jV), PV), WX = VV
            } else EX[tV + XV] = OX[0]
          },
          KV = VV => {
            let pV = rX(VV, EX, XV, WX, tV, EV, ((VV, XV, tV) => {
              if (tV) return PV = !0;
              WX = XV;
              let pV = EX;
              return sV(VV), nV(), pV !== EX ? {
                position: WX,
                targetView: FX,
                target: EX
              } : WX
            }), this);
            if (0 === pV) return lV(VV);
            WX = pV
          }
      }
      useBuffer(VV) {
        EX = VV, FX = EX.dataView || (EX.dataView = new DataView(EX.buffer, EX.byteOffset, EX.byteLength)), WX = 0
      }
      set position(VV) {
        WX = VV
      }
      get position() {
        return WX
      }
      set buffer(VV) {
        EX = VV
      }
      get buffer() {
        return EX
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function uX(VV, XV, PV, tV) {
      let pV = VV.byteLength;
      if (pV + 1 < 256) {
        var {
          target: fV,
          position: IV
        } = PV(4 + pV);
        fV[IV++] = 199, fV[IV++] = pV + 1
      } else if (pV + 1 < 65536) {
        var {
          target: fV,
          position: IV
        } = PV(5 + pV);
        fV[IV++] = 200, fV[IV++] = pV + 1 >> 8, fV[IV++] = pV + 1 & 255
      } else {
        var {
          target: fV,
          position: IV,
          targetView: SV
        } = PV(7 + pV);
        fV[IV++] = 201, SV.setUint32(IV, pV + 1), IV += 4
      }
      fV[IV++] = 116, fV[IV++] = XV, VV.buffer || (VV = new Uint8Array(VV)), fV.set(new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength), IV)
    }

    function vX(VV, XV) {
      let PV = VV.byteLength;
      var tV, pV;
      if (PV < 256) {
        var {
          target: tV,
          position: pV
        } = XV(PV + 2);
        tV[pV++] = 196, tV[pV++] = PV
      } else if (PV < 65536) {
        var {
          target: tV,
          position: pV
        } = XV(PV + 3);
        tV[pV++] = 197, tV[pV++] = PV >> 8, tV[pV++] = 255 & PV
      } else {
        var {
          target: tV,
          position: pV,
          targetView: fV
        } = XV(PV + 5);
        tV[pV++] = 198, fV.setUint32(pV, PV), pV += 4
      }
      tV.set(VV, pV)
    }

    function DX(VV, XV, PV, tV) {
      let pV = VV.length;
      switch (pV) {
        case 1:
          XV[PV++] = 212;
          break;
        case 2:
          XV[PV++] = 213;
          break;
        case 4:
          XV[PV++] = 214;
          break;
        case 8:
          XV[PV++] = 215;
          break;
        case 16:
          XV[PV++] = 216;
          break;
        default:
          pV < 256 ? (XV[PV++] = 199, XV[PV++] = pV) : pV < 65536 ? (XV[PV++] = 200, XV[PV++] = pV >> 8, XV[PV++] = 255 & pV) : (XV[PV++] = 201, XV[PV++] = pV >> 24, XV[PV++] = pV >> 16 & 255, XV[PV++] = pV >> 8 & 255, XV[PV++] = 255 & pV)
      }
      return XV[PV++] = tV, XV.set(VV, PV), PV += pV
    }

    function BX(VV, XV, PV) {
      if (dX.length > 0) {
        FX.setUint32(dX.position + VV, WX + PV - dX.position - VV), dX.stringsPosition = WX - VV;
        let tV = dX;
        dX = null, XV(tV[0]), XV(tV[1])
      }
    }

    function QX(VV) {
      if (VV.Class) {
        if (!VV.pack && !VV.write) throw new Error("Extension has no pack or write function");
        if (VV.pack && !VV.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        wX.unshift(VV.Class), TX.unshift(VV)
      }! function(VV) {
        VV.unpack ? eV[VV.type] = VV.unpack : eV[VV.type] = VV
      }(VV)
    }

    function oX(VV, XV) {
      return VV.isCompatible = VV => {
        let PV = !VV || (XV.lastNamedStructuresLength || 0) === VV.length;
        return PV || XV._mergeStructures(VV), PV
      }, VV
    }
    wX = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, YV], TX = [{
      pack(VV, XV, PV) {
        let tV = VV.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === VV.getMilliseconds()) && tV >= 0 && tV < 4294967296) {
          let {
            target: VV,
            targetView: PV,
            position: pV
          } = XV(6);
          VV[pV++] = 214, VV[pV++] = 255, PV.setUint32(pV, tV)
        } else if (tV > 0 && tV < 4294967296) {
          let {
            target: PV,
            targetView: pV,
            position: fV
          } = XV(10);
          PV[fV++] = 215, PV[fV++] = 255, pV.setUint32(fV, 4e6 * VV.getMilliseconds() + (tV / 1e3 / 4294967296 | 0)), pV.setUint32(fV + 4, tV)
        } else if (isNaN(tV)) {
          if (this.onInvalidDate) return XV(0), PV(this.onInvalidDate());
          let {
            target: VV,
            targetView: tV,
            position: pV
          } = XV(3);
          VV[pV++] = 212, VV[pV++] = 255, VV[pV++] = 255
        } else {
          let {
            target: PV,
            targetView: pV,
            position: fV
          } = XV(15);
          PV[fV++] = 199, PV[fV++] = 12, PV[fV++] = 255, pV.setUint32(fV, 1e6 * VV.getMilliseconds()), pV.setBigInt64(fV + 4, BigInt(Math.floor(tV)))
        }
      }
    }, {
      pack(VV, XV, PV) {
        if (this.setAsEmptyObject) return XV(0), PV({});
        let tV = Array.from(VV),
          {
            target: pV,
            position: fV
          } = XV(this.moreTypes ? 3 : 0);
        this.moreTypes && (pV[fV++] = 212, pV[fV++] = 115, pV[fV++] = 0), PV(tV)
      }
    }, {
      pack(VV, XV, PV) {
        let {
          target: tV,
          position: pV
        } = XV(this.moreTypes ? 3 : 0);
        this.moreTypes && (tV[pV++] = 212, tV[pV++] = 101, tV[pV++] = 0), PV([VV.name, VV.message, VV.cause])
      }
    }, {
      pack(VV, XV, PV) {
        let {
          target: tV,
          position: pV
        } = XV(this.moreTypes ? 3 : 0);
        this.moreTypes && (tV[pV++] = 212, tV[pV++] = 120, tV[pV++] = 0), PV([VV.source, VV.flags])
      }
    }, {
      pack(VV, XV) {
        this.moreTypes ? uX(VV, 16, XV) : vX(YX ? Buffer.from(VV) : new Uint8Array(VV), XV)
      }
    }, {
      pack(VV, XV) {
        let PV = VV.constructor;
        PV !== CX && this.moreTypes ? uX(VV, PX.indexOf(PV.name), XV) : vX(VV, XV)
      }
    }, {
      pack(VV, XV) {
        let {
          target: PV,
          position: tV
        } = XV(1);
        PV[tV] = 193
      }
    }];
    let hX = new zX({
      useRecords: !1
    });
    const qX = hX.pack,
      GX = hX.pack,
      JX = zX,
      {
        NEVER: NX,
        ALWAYS: RX,
        DECIMAL_ROUND: MX,
        DECIMAL_FIT: AX
      } = kX,
      yX = 512,
      xX = 1024,
      HX = 2048;
    const mX = function(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!VV || "object" !== typeof VV) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const PV = new KV(XV);
        let tV;
        const pV = VV => {
          let XV;
          tV && (VV = Buffer.concat([tV, VV]), tV = void 0);
          try {
            XV = PV.unpackMultiple(VV)
          } catch (pV) {
            if (!pV.incomplete) throw pV;
            tV = VV.slice(pV.lastPosition), XV = pV.values
          }
          return XV
        };
        return "function" === typeof VV[Symbol.iterator] ? function*() {
          for (const XV of VV) yield* pV(XV)
        }() : "function" === typeof VV[Symbol.asyncIterator] ? async function*() {
          for await (const XV of VV) yield* pV(XV)
        }(): void 0
      },
      VP = function(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (VV && "object" === typeof VV) {
          if ("function" === typeof VV[Symbol.iterator]) return function*(VV, XV) {
            const PV = new zX(XV);
            for (const tV of VV) yield PV.pack(tV)
          }(VV, XV);
          if ("function" === typeof VV.then || "function" === typeof VV[Symbol.asyncIterator]) return async function*(VV, XV) {
            const PV = new zX(XV);
            for await (const tV of VV) yield PV.pack(tV)
          }(VV, XV);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      XP = !1,
      PP = !0
  },
  10940: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      $changes: () => TV,
      $childType: () => wV,
      $decoder: () => ZV,
      $deleteByIndex: () => kV,
      $encoder: () => jV,
      $filter: () => cV,
      $getByIndex: () => bV,
      $numFields: () => FV,
      $refId: () => SV,
      $track: () => gV,
      $values: () => UV,
      ArraySchema: () => Pt,
      Callbacks: () => tp,
      ChangeTree: () => WP,
      CollectionSchema: () => ft,
      Decoder: () => At,
      Encoder: () => Jt,
      FieldBuilder: () => gt,
      MapSchema: () => pt,
      Metadata: () => MX,
      OPERATION: () => pV,
      Reflection: () => mt,
      ReflectionField: () => xt,
      ReflectionType: () => Ht,
      Root: () => dt,
      Schema: () => rt,
      SetSchema: () => It,
      StateCallbackStrategy: () => Pp,
      StateView: () => Dt,
      StreamSchema: () => St,
      TypeContext: () => oX,
      createPool: () => fp,
      decode: () => sX,
      decodeKeyValueOperation: () => yP,
      decodeSchemaOperation: () => AP,
      defineCustomTypes: () => lX,
      defineTypes: () => Ot,
      deprecated: () => lt,
      dumpChanges: () => Kt,
      encode: () => XX,
      encodeArray: () => BP,
      encodeIndexedEntry: () => vP,
      encodeKeyValueOperation: () => DP,
      encodeMapEntry: () => uP,
      encodeSchemaOperation: () => zP,
      UL: () => Tt,
      fullStateOnly: () => st,
      getDecoderStateCallbacks: () => Vp,
      getEncodeDescriptor: () => VP,
      getRawChangesCallback: () => Xp,
      isBuilder: () => jt,
      patchOnly: () => et,
      registerType: () => CX,
      schema: () => Ft,
      t: () => kt,
      type: () => Yt,
      unreliable: () => nt,
      view: () => wt
    });
    const tV = 255;
    var pV;

    function fV(VV) {
      Object.defineProperty(VV, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(VV) {
      VV[VV.ADD = 128] = "ADD", VV[VV.REPLACE = 0] = "REPLACE", VV[VV.DELETE = 64] = "DELETE", VV[VV.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", VV[VV.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", VV[VV.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", VV[VV.CLEAR = 10] = "CLEAR", VV[VV.REVERSE = 15] = "REVERSE", VV[VV.MOVE = 32] = "MOVE", VV[VV.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", VV[VV.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(pV || (pV = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const IV = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const VV = "colyseus.symbolRegistry",
        XV = IV[VV] || (IV[VV] = Object.create(null));
      Symbol.for = function(VV) {
        return XV[VV] || (XV[VV] = Symbol(VV))
      }, Symbol.keyFor = function(VV) {
        for (const PV in XV)
          if (XV[PV] === VV) return PV
      }
    }
    const SV = Symbol.for("$refId"),
      gV = "~track",
      jV = "~encoder",
      ZV = "~decoder",
      cV = "~filter",
      bV = "~getByIndex",
      kV = "~deleteByIndex",
      LV = "~resyncPrune",
      TV = Symbol.for("$changes"),
      wV = Symbol.for("$childType"),
      nV = Symbol.for("$proxyTarget"),
      eV = "~onEncodeEnd",
      sV = "~reset",
      YV = "~onDecodeEnd",
      UV = Symbol.for("$values"),
      CV = "~builder",
      lV = "~descriptors",
      EV = "~__encodeDescriptor",
      OV = "~encoders",
      FV = "~__numFields",
      KV = "~__refTypeFieldIndexes",
      rV = "~__viewFieldIndexes",
      WV = "$__fieldIndexesByViewTag",
      dV = "~__unreliableFieldIndexes",
      aV = "~__patchOnlyFieldIndexes",
      iV = "~__fullSyncSkipIndexes",
      zV = "~__fullStateOnlyFieldIndexes",
      uV = "~__streamFieldIndexes",
      vV = "~__streamPriorities";
    let DV;
    try {
      DV = new TextEncoder
    } catch (Ip) {}
    const BV = new ArrayBuffer(8),
      QV = new Int32Array(BV),
      oV = new Float32Array(BV),
      hV = new Float64Array(BV),
      qV = new BigInt64Array(BV),
      GV = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(VV, XV) {
        for (var PV = 0, tV = 0, pV = 0, fV = VV.length; pV < fV; pV++)(PV = VV.charCodeAt(pV)) < 128 ? tV += 1 : PV < 2048 ? tV += 2 : PV < 55296 || PV >= 57344 ? tV += 3 : (pV++, tV += 4);
        return tV
      };

    function JV(VV, XV, PV) {
      for (var tV = 0, pV = 0, fV = XV.length; pV < fV; pV++)(tV = XV.charCodeAt(pV)) < 128 ? VV[PV.offset++] = tV : tV < 2048 ? (VV[PV.offset] = 192 | tV >> 6, VV[PV.offset + 1] = 128 | 63 & tV, PV.offset += 2) : tV < 55296 || tV >= 57344 ? (VV[PV.offset] = 224 | tV >> 12, VV[PV.offset + 1] = 128 | tV >> 6 & 63, VV[PV.offset + 2] = 128 | 63 & tV, PV.offset += 3) : (pV++, tV = 65536 + ((1023 & tV) << 10 | 1023 & XV.charCodeAt(pV)), VV[PV.offset] = 240 | tV >> 18, VV[PV.offset + 1] = 128 | tV >> 12 & 63, VV[PV.offset + 2] = 128 | tV >> 6 & 63, VV[PV.offset + 3] = 128 | 63 & tV, PV.offset += 4)
    }

    function NV(VV, XV, PV) {
      VV[PV.offset++] = 255 & XV
    }

    function RV(VV, XV, PV) {
      VV[PV.offset++] = 255 & XV, VV[PV.offset++] = XV >> 8 & 255
    }

    function MV(VV, XV, PV) {
      VV[PV.offset++] = 255 & XV, VV[PV.offset++] = XV >> 8 & 255
    }

    function AV(VV, XV, PV) {
      VV[PV.offset++] = 255 & XV, VV[PV.offset++] = XV >> 8 & 255, VV[PV.offset++] = XV >> 16 & 255, VV[PV.offset++] = XV >> 24 & 255
    }

    function yV(VV, XV, PV) {
      const tV = XV >> 24,
        pV = XV >> 16,
        fV = XV >> 8,
        IV = XV;
      VV[PV.offset++] = 255 & IV, VV[PV.offset++] = 255 & fV, VV[PV.offset++] = 255 & pV, VV[PV.offset++] = 255 & tV
    }

    function xV(VV, XV, PV) {
      const tV = Math.floor(XV / Math.pow(2, 32));
      yV(VV, XV >>> 0, PV), yV(VV, tV, PV)
    }

    function HV(VV, XV, PV) {
      const tV = XV / Math.pow(2, 32) | 0;
      yV(VV, XV >>> 0, PV), yV(VV, tV, PV)
    }

    function mV(VV, XV, PV) {
      oV[0] = XV, AV(VV, QV[0], PV)
    }

    function VX(VV, XV, PV) {
      hV[0] = XV, AV(VV, QV[0], PV), AV(VV, QV[1], PV)
    }
    const XX = {
        int8: NV,
        uint8: function(VV, XV, PV) {
          VV[PV.offset++] = 255 & XV
        },
        int16: RV,
        uint16: MV,
        int32: AV,
        uint32: yV,
        int64: xV,
        uint64: HV,
        bigint64: function(VV, XV, PV) {
          qV[0] = BigInt.asIntN(64, XV), AV(VV, QV[0], PV), AV(VV, QV[1], PV)
        },
        biguint64: function(VV, XV, PV) {
          qV[0] = BigInt.asIntN(64, XV), AV(VV, QV[0], PV), AV(VV, QV[1], PV)
        },
        float32: mV,
        float64: VX,
        boolean: function(VV, XV, PV) {
          VV[PV.offset++] = XV ? 1 : 0
        },
        string: function(VV, XV, PV) {
          XV || (XV = "");
          let tV = GV(XV, "utf8"),
            pV = 0;
          if (tV < 32) VV[PV.offset++] = 160 | tV, pV = 1;
          else if (tV < 256) VV[PV.offset++] = 217, VV[PV.offset++] = tV, pV = 2;
          else if (tV < 65536) VV[PV.offset++] = 218, MV(VV, tV, PV), pV = 3;
          else {
            if (!(tV < 4294967296)) throw new Error("String too long");
            VV[PV.offset++] = 219, yV(VV, tV, PV), pV = 5
          }
          return JV(VV, XV, PV), pV + tV
        },
        number: function VV(XV, PV, tV) {
          return isNaN(PV) ? VV(XV, 0, tV) : isFinite(PV) ? PV !== (0 | PV) ? Math.abs(PV) <= 34028235e31 && (oV[0] = PV, Math.abs(Math.abs(oV[0]) - Math.abs(PV)) < 1e-4) ? (XV[tV.offset++] = 202, mV(XV, PV, tV), 5) : (XV[tV.offset++] = 203, VX(XV, PV, tV), 9) : PV >= 0 ? PV < 128 ? (XV[tV.offset++] = 255 & PV, 1) : PV < 256 ? (XV[tV.offset++] = 204, XV[tV.offset++] = 255 & PV, 2) : PV < 65536 ? (XV[tV.offset++] = 205, MV(XV, PV, tV), 3) : PV < 4294967296 ? (XV[tV.offset++] = 206, yV(XV, PV, tV), 5) : (XV[tV.offset++] = 207, HV(XV, PV, tV), 9) : PV >= -32 ? (XV[tV.offset++] = 224 | PV + 32, 1) : PV >= -128 ? (XV[tV.offset++] = 208, NV(XV, PV, tV), 2) : PV >= -32768 ? (XV[tV.offset++] = 209, RV(XV, PV, tV), 3) : PV >= -2147483648 ? (XV[tV.offset++] = 210, AV(XV, PV, tV), 5) : (XV[tV.offset++] = 211, xV(XV, PV, tV), 9) : VV(XV, PV > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, tV)
        },
        utf8Write: JV,
        utf8Length: GV
      },
      PX = new ArrayBuffer(8),
      tX = new Int32Array(PX),
      pX = new Float32Array(PX),
      fX = new Float64Array(PX),
      IX = new BigUint64Array(PX),
      SX = new BigInt64Array(PX);

    function gX(VV, XV, PV) {
      PV > VV.length - XV.offset && (PV = VV.length - XV.offset);
      for (var tV = "", pV = 0, fV = XV.offset, IV = XV.offset + PV; fV < IV; fV++) {
        var SV = VV[fV];
        if (0 !== (128 & SV))
          if (192 !== (224 & SV))
            if (224 !== (240 & SV)) {
              if (240 !== (248 & SV)) {
                console.error("decode.utf8Read(): Invalid byte " + SV + " at offset " + fV + ". Skip to end of string: " + (XV.offset + PV));
                break
              }(pV = (7 & SV) << 18 | (63 & VV[++fV]) << 12 | (63 & VV[++fV]) << 6 | 63 & VV[++fV]) >= 65536 ? (pV -= 65536, tV += String.fromCharCode(55296 + (pV >>> 10), 56320 + (1023 & pV))) : tV += String.fromCharCode(pV)
            } else tV += String.fromCharCode((15 & SV) << 12 | (63 & VV[++fV]) << 6 | 63 & VV[++fV]);
        else tV += String.fromCharCode((31 & SV) << 6 | 63 & VV[++fV]);
        else tV += String.fromCharCode(SV)
      }
      return XV.offset += PV, tV
    }

    function jX(VV, XV) {
      return ZX(VV, XV) << 24 >> 24
    }

    function ZX(VV, XV) {
      return VV[XV.offset++]
    }

    function cX(VV, XV) {
      return bX(VV, XV) << 16 >> 16
    }

    function bX(VV, XV) {
      return VV[XV.offset++] | VV[XV.offset++] << 8
    }

    function kX(VV, XV) {
      return VV[XV.offset++] | VV[XV.offset++] << 8 | VV[XV.offset++] << 16 | VV[XV.offset++] << 24
    }

    function LX(VV, XV) {
      return kX(VV, XV) >>> 0
    }

    function TX(VV, XV) {
      return tX[0] = kX(VV, XV), pX[0]
    }

    function wX(VV, XV) {
      return tX[0] = kX(VV, XV), tX[1] = kX(VV, XV), fX[0]
    }

    function nX(VV, XV) {
      const PV = LX(VV, XV);
      return kX(VV, XV) * Math.pow(2, 32) + PV
    }

    function eX(VV, XV) {
      const PV = LX(VV, XV);
      return LX(VV, XV) * Math.pow(2, 32) + PV
    }
    const sX = {
        utf8Read: gX,
        int8: jX,
        uint8: ZX,
        int16: cX,
        uint16: bX,
        int32: kX,
        uint32: LX,
        float32: TX,
        float64: wX,
        int64: nX,
        uint64: eX,
        bigint64: function(VV, XV) {
          return tX[0] = kX(VV, XV), tX[1] = kX(VV, XV), SX[0]
        },
        biguint64: function(VV, XV) {
          return tX[0] = kX(VV, XV), tX[1] = kX(VV, XV), IX[0]
        },
        boolean: function(VV, XV) {
          return ZX(VV, XV) > 0
        },
        string: function(VV, XV) {
          const PV = VV[XV.offset++];
          let tV;
          return PV < 192 ? tV = 31 & PV : 217 === PV ? tV = ZX(VV, XV) : 218 === PV ? tV = bX(VV, XV) : 219 === PV && (tV = LX(VV, XV)), gX(VV, XV, tV)
        },
        number: function(VV, XV) {
          const PV = VV[XV.offset++];
          return PV < 128 ? PV : 202 === PV ? TX(VV, XV) : 203 === PV ? wX(VV, XV) : 204 === PV ? ZX(VV, XV) : 205 === PV ? bX(VV, XV) : 206 === PV ? LX(VV, XV) : 207 === PV ? eX(VV, XV) : 208 === PV ? jX(VV, XV) : 209 === PV ? cX(VV, XV) : 210 === PV ? kX(VV, XV) : 211 === PV ? nX(VV, XV) : PV > 223 ? -1 * (255 - PV + 1) : void 0
        },
        stringCheck: function(VV, XV) {
          const PV = VV[XV.offset];
          return PV < 192 && PV > 160 || 217 === PV || 218 === PV || 219 === PV
        }
      },
      YX = {},
      UX = new Map;

    function CX(VV, XV) {
      XV.constructor && (Object.prototype.hasOwnProperty.call(XV, "constructor") && null == XV.constructor[Symbol.metadata] && fV(XV.constructor), UX.set(XV.constructor, VV), YX[VV] = XV), XV.encode && (XX[VV] = XV.encode), XV.decode && (sX[VV] = XV.decode)
    }

    function lX(VV) {
      for (const XV in VV) CX(XV, VV[XV]);
      return VV => Yt(VV)
    }
    const EX = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function OX() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function FX(VV) {
      return VV._stream ??= OX()
    }

    function KX(VV, XV, PV) {
      0 === XV.activeViews.size && FX(VV).broadcastPending.add(PV)
    }

    function rX(VV, XV, PV, tV) {
      const fV = VV._stream;
      if (void 0 === fV) return !0;
      let IV = !1;
      return fV.broadcastPending.delete(tV) ? IV = !0 : fV.sentBroadcast.delete(tV) && fV.broadcastDeletes.add(tV), XV.forEachActiveView((VV => {
        const XV = fV.pendingByView.get(VV.id);
        if (XV?.has(tV)) return XV.delete(tV), void(IV = !0);
        const SV = fV.sentByView.get(VV.id);
        if (SV?.has(tV)) {
          SV.delete(tV);
          let XV = VV.changes.get(PV);
          void 0 === XV && (XV = new Map, VV.changes.set(PV, XV)), XV.set(tV, pV.DELETE)
        }
      })), IV
    }

    function WX(VV, XV) {
      const PV = VV._stream?.pendingByView;
      if (void 0 === PV) return !1;
      for (const [tV, pV] of PV)
        if (pV.size > 0 && void 0 !== XV.activeViews.get(tV)?.deref()) return !0;
      return !1
    }

    function dX(VV) {
      const XV = VV._stream;
      return void 0 !== XV && (XV.broadcastPending.size > 0 || XV.broadcastDeletes.size > 0)
    }

    function aX(VV, XV, PV) {
      const tV = FX(VV);
      let pV = tV.pendingByView.get(XV);
      void 0 === pV && (pV = new Set, tV.pendingByView.set(XV, pV)), pV.add(PV)
    }

    function iX(VV, XV) {
      const PV = VV._stream;
      void 0 !== PV && (PV.pendingByView.delete(XV), PV.sentByView.delete(XV), PV.priorityByView?.delete(XV))
    }
    const zX = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function uX(VV) {
      if (null == VV || "object" !== typeof VV) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: XV,
        max: PV
      } = VV;
      if ("number" !== typeof XV || "number" !== typeof PV || !(PV > XV) || !Number.isFinite(XV) || !Number.isFinite(PV)) throw new Error(`t.quantized(): require finite min < max (got min=${XV}, max=${PV}).`);
      const tV = VV.bits ?? 16;
      if (8 !== tV && 16 !== tV && 32 !== tV) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${tV}).`);
      const pV = VV.mode ?? "clamp";
      if ("clamp" !== pV && "wrap" !== pV) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(pV)}).`);
      const fV = "wrap" === pV,
        IV = Math.pow(2, tV);
      return {
        min: XV,
        max: PV,
        bits: tV,
        wrap: fV,
        wire: zX[tV],
        range: PV - XV,
        span: fV ? IV : XV === -PV ? IV - 2 : IV - 1
      }
    }

    function vX(VV) {
      return null !== VV && "object" === typeof VV && void 0 !== VV.quantized
    }

    function DX(VV, XV) {
      if (VV.wrap) {
        if (!Number.isFinite(XV)) return 0;
        const PV = VV.range;
        let tV = (XV - VV.min) % PV;
        tV < 0 && (tV += PV);
        const pV = VV.span;
        return Math.floor(tV / PV * pV + .5) % pV
      }
      if (XV !== XV) return 0;
      const PV = XV < VV.min ? VV.min : XV > VV.max ? VV.max : XV;
      return Math.floor((PV - VV.min) / VV.range * VV.span + .5)
    }

    function BX(VV, XV) {
      return VV.min + XV / VV.span * VV.range
    }

    function QX(VV) {
      const XV = XX[VV.wire];
      return (PV, tV, pV) => XV(PV, DX(VV, tV), pV)
    }
    class oX {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(VV) {
        const XV = Object.getPrototypeOf(VV);
        if (XV !== rt) {
          let PV = oX.inheritedTypes.get(XV);
          PV || (PV = new Set, oX.inheritedTypes.set(XV, PV)), PV.add(VV)
        }
      }
      static cache(VV) {
        let XV = oX.cachedContexts.get(VV);
        return XV || (XV = new oX(VV), oX.cachedContexts.set(VV, XV)), XV
      }
      constructor(VV) {
        VV && this.discoverTypes(VV)
      }
      has(VV) {
        return this.schemas.has(VV)
      }
      get(VV) {
        return this.types[VV]
      }
      add(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(VV) && (this.types[XV] = VV, null == VV[Symbol.metadata] && MX.initialize(VV), this.schemas.set(VV, XV), !0)
      }
      getTypeId(VV) {
        return this.schemas.get(VV)
      }
      discoverTypes(VV) {
        if (!this.add(VV)) return;
        oX.inheritedTypes.get(VV)?.forEach((VV => {
          this.discoverTypes(VV)
        }));
        let XV = VV;
        for (;
          (XV = Object.getPrototypeOf(XV)) && XV !== rt && XV !== Function.prototype;) this.discoverTypes(XV);
        const PV = VV[Symbol.metadata];
        (PV[rV] || PV[uV]) && (this.hasFilters = !0);
        for (const tV in PV) {
          const VV = PV[tV].type;
          if ("string" !== typeof VV && !vX(VV))
            if ("function" === typeof VV) this.discoverTypes(VV);
            else {
              const XV = Object.values(VV)[0];
              if ("string" === typeof XV) continue;
              this.discoverTypes(XV)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function hX(VV) {
      const XV = GX(VV);
      return XV ? {
        complexTypeKlass: YX[XV],
        childType: VV[XV]
      } : {
        complexTypeKlass: !1,
        childType: VV
      }
    }

    function qX(VV, XV) {
      const PV = JX(VV),
        tV = GX(PV),
        pV = tV && GX(PV[tV]);
      if (pV) throw new Error(`${XV?`${XV}: `:""}@colyseus/schema: nested collections are not supported ("${tV}" of "${pV}"). Collections can only hold primitive types or Schema classes, wrap the inner ${pV} in a Schema class.`);
      return PV
    }

    function GX(VV) {
      return "object" === typeof VV && null !== VV ? Object.keys(VV).find((VV => void 0 !== YX[VV])) : void 0
    }

    function JX(VV) {
      if ("object" !== typeof VV || null === VV) return VV;
      if (Array.isArray(VV)) return {
        array: JX(VV[0])
      };
      const XV = function(VV) {
        const XV = Object.keys(VV),
          PV = XV.filter((VV => /\d+/.test(VV)));
        if (PV.length > 0 && PV.length === XV.length / 2 && VV[VV[PV[0]]] == PV[0]) return "number";
        if (XV.length > 0 && XV.every((XV => VV[XV] === XV))) return "string"
      }(VV);
      if (XV) return XV;
      if (vX(VV)) return "string" === typeof VV.quantized.wire ? VV : {
        quantized: uX(VV.quantized)
      };
      if (void 0 !== VV.type) return JX(VV.type);
      const PV = GX(VV);
      return PV && (VV[PV] = JX(VV[PV])), VV
    }
    const NX = [KV, dV, aV, iV, zV, uV, OV];

    function RX(VV, XV, PV) {
      VV[XV] || Object.defineProperty(VV, XV, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), VV[XV].push(PV)
    }
    const MX = {
        addField(VV, XV, PV, tV, pV) {
          if (XV >= 63) throw new Error(`Can't define field '${PV}'.\nSchema instances may only have up to 63 fields.`);
          VV[XV] = Object.assign(VV[XV] || {}, {
            type: tV,
            index: XV,
            name: PV
          }), Object.defineProperty(VV, lV, {
            value: VV[lV] || {},
            enumerable: !1,
            configurable: !0
          }), VV[lV][PV] = pV || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(VV, FV, {
            value: XV,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(VV, PV, {
            value: XV,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof VV[XV].type || vX(VV[XV].type) || (void 0 === VV[KV] && Object.defineProperty(VV, KV, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), VV[KV].push(XV));
          const fV = VV[XV].type;
          if (fV && "object" === typeof fV && void 0 !== fV.stream) {
            if (void 0 !== fV.array) throw new Error(EX);
            VV[XV].stream = !0, VV[uV] || Object.defineProperty(VV, uV, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), VV[uV].includes(XV) || VV[uV].push(XV);
            const pV = tV?.priority;
            "function" === typeof pV && MX.setStreamPriority(VV, PV, pV)
          }
        },
        setTag(VV, XV, PV) {
          const tV = VV[XV];
          if (VV[tV].tag = PV, VV[rV] || (Object.defineProperty(VV, rV, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(VV, WV, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), VV[rV].push(tV), PV < 0) VV[WV][PV] || (VV[WV][PV] = []), VV[WV][PV].push(tV);
          else
            for (let pV = PV; pV > 0; pV &= pV - 1) {
              const XV = pV & -pV;
              VV[WV][XV] || (VV[WV][XV] = []), VV[WV][XV].push(tV)
            }
        },
        setUnreliable(VV, XV) {
          const PV = VV[XV];
          if ("string" !== typeof VV[PV].type) throw new Error(`@unreliable cannot be applied to ref-type field "${XV}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          VV[PV].unreliable = !0, VV[dV] || Object.defineProperty(VV, dV, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), VV[dV].push(PV)
        },
        setPatchOnly(VV, XV) {
          const PV = VV[XV];
          if (VV[PV].fullStateOnly) throw new Error(`field "${XV}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          VV[PV].patchOnly = !0, RX(VV, aV, PV), RX(VV, iV, PV)
        },
        setDeprecated(VV, XV) {
          const PV = VV[XV];
          VV[PV].deprecated = !0, RX(VV, iV, PV), Object.defineProperty(VV, PV, {
            value: VV[PV],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(VV, XV) {
          const PV = VV[XV];
          if (VV[PV].patchOnly) throw new Error(`field "${XV}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          VV[PV].fullStateOnly = !0, RX(VV, zV, PV)
        },
        setStream(VV, XV) {
          const PV = VV[XV];
          VV[PV].stream = !0, VV[uV] || Object.defineProperty(VV, uV, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), VV[uV].push(PV)
        },
        setStreamPriority(VV, XV, PV) {
          const tV = VV[XV];
          VV[vV] || Object.defineProperty(VV, vV, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), VV[vV][tV] = PV
        },
        getStreamPriority: (VV, XV) => VV?.[vV]?.[XV],
        defineField(VV, XV, PV, tV, pV) {
          const fV = qX(pV, `${VV.name}.${tV}`),
            {
              complexTypeKlass: IV,
              childType: SV
            } = hX(fV);
          MX.addField(XV, PV, tV, fV, Ct(tV, PV, SV, IV)), XV[lV][tV] && Object.defineProperty(VV.prototype, tV, XV[lV][tV]), ("string" === typeof fV || vX(fV)) && (XV[OV] || Object.defineProperty(XV, OV, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), XV[OV][PV] = "string" === typeof fV ? XX[fV] : QX(fV.quantized))
        },
        setFields(VV, XV) {
          const PV = VV.prototype.constructor;
          oX.register(PV);
          const tV = Object.getPrototypeOf(PV),
            pV = tV && tV[Symbol.metadata],
            fV = MX.initialize(PV);
          PV[gV] || (PV[gV] = rt[gV]), PV[jV] || (PV[jV] = rt[jV]), PV[ZV] || (PV[ZV] = rt[ZV]), PV.prototype.toJSON || (PV.prototype.toJSON = rt.prototype.toJSON);
          let IV = fV[FV] ?? (pV && pV[FV]) ?? -1;
          IV++, fV[OV] || Object.defineProperty(fV, OV, {
            value: pV?.[OV] ? [...pV[OV]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const SV in XV) {
            if (void 0 !== fV[SV]) throw new Error(`@colyseus/schema: Duplicate '${SV}' definition on '${PV.name||"(anonymous)"}'.`);
            MX.defineField(PV, fV, IV, SV, XV[SV]), IV++
          }
          return VV
        },
        isDeprecated: (VV, XV) => !0 === VV[XV].deprecated,
        initialize(VV) {
          const XV = Object.getPrototypeOf(VV),
            PV = XV[Symbol.metadata];
          let tV = VV[Symbol.metadata] ?? Object.create(null);
          if (XV !== rt && tV === PV && (tV = Object.create(null), PV)) {
            Object.setPrototypeOf(tV, PV), Object.defineProperty(tV, FV, {
              value: PV[FV],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== PV[rV] && (Object.defineProperty(tV, rV, {
              value: [...PV[rV]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(tV, WV, {
              value: {
                ...PV[WV]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const VV of NX) {
              const XV = PV[VV];
              void 0 !== XV && Object.defineProperty(tV, VV, {
                value: [...XV],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(tV, lV, {
              value: {
                ...PV[lV]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(VV, Symbol.metadata, {
            value: tV,
            writable: !1,
            configurable: !0
          }), tV
        },
        isValidInstance: VV => VV.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(VV.constructor[Symbol.metadata], FV),
        getFields(VV) {
          const XV = VV[Symbol.metadata],
            PV = {};
          for (let tV = 0; tV <= XV[FV]; tV++) PV[XV[tV].name] = XV[tV].type;
          return PV
        },
        hasViewTagAtIndex: (VV, XV) => VV?.[rV]?.includes(XV),
        hasUnreliableAtIndex: (VV, XV) => VV?.[dV]?.includes(XV),
        hasPatchOnlyAtIndex: (VV, XV) => VV?.[aV]?.includes(XV),
        hasFullStateOnlyAtIndex: (VV, XV) => VV?.[zV]?.includes(XV),
        hasStreamAtIndex: (VV, XV) => VV?.[uV]?.includes(XV)
      },
      AX = (VV, XV, PV) => VV(XV, PV);
    class yX {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(VV) {
        this.ops = new Uint8Array(Math.max(VV + 1, 1))
      }
      record(VV, XV) {
        const PV = this.ops[VV];
        0 === PV ? this.ops[VV] = XV : (PV === pV.DELETE || PV === pV.ADD && XV === pV.DELETE_AND_ADD) && (this.ops[VV] = pV.DELETE_AND_ADD), VV < 32 ? this.dirtyLow |= 1 << VV : this.dirtyHigh |= 1 << VV - 32
      }
      recordDelete(VV, XV) {
        this.ops[VV] = XV, VV < 32 ? this.dirtyLow |= 1 << VV : this.dirtyHigh |= 1 << VV - 32
      }
      recordRaw(VV, XV) {
        this.record(VV, XV)
      }
      operationAt(VV) {
        const XV = this.ops[VV];
        return 0 === XV ? void 0 : XV
      }
      setOperationAt(VV, XV) {
        this.ops[VV] = XV
      }
      forEach(VV) {
        this.forEachWithCtx(VV, AX)
      }
      forEachWithCtx(VV, XV) {
        let PV = this.dirtyLow,
          tV = this.dirtyHigh;
        const pV = this.ops;
        for (; 0 !== PV;) {
          const tV = PV & -PV,
            fV = 31 - Math.clz32(tV);
          PV ^= tV, XV(VV, fV, pV[fV])
        }
        for (; 0 !== tV;) {
          const PV = tV & -tV,
            fV = 31 - Math.clz32(PV) + 32;
          tV ^= PV, XV(VV, fV, pV[fV])
        }
      }
      size() {
        return HX(this.dirtyLow) + HX(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class xX {
      ML = new Map;
      pureOps = [];
      record(VV, XV) {
        const PV = this.ML.get(VV);
        void 0 === PV ? this.ML.set(VV, XV) : (PV === pV.DELETE || PV === pV.ADD && XV === pV.DELETE_AND_ADD) && this.ML.set(VV, pV.DELETE_AND_ADD)
      }
      recordDelete(VV, XV) {
        this.ML.set(VV, XV)
      }
      recordRaw(VV, XV) {
        this.ML.set(VV, XV)
      }
      recordPure(VV) {
        this.pureOps.push([this.ML.size, VV])
      }
      operationAt(VV) {
        return this.ML.get(VV)
      }
      setOperationAt(VV, XV) {
        this.ML.has(VV) && this.ML.set(VV, XV)
      }
      forEach(VV) {
        this.forEachWithCtx(VV, AX)
      }
      forEachWithCtx(VV, XV) {
        const PV = this.pureOps;
        if (PV.length > 0) {
          let tV = 0,
            pV = 0;
          for (const [fV, IV] of this.ML) {
            for (; tV < PV.length && PV[tV][0] <= pV;) {
              const pV = PV[tV++][1];
              XV(VV, -pV, pV)
            }
            XV(VV, fV, IV), pV++
          }
          for (; tV < PV.length;) {
            const pV = PV[tV++][1];
            XV(VV, -pV, pV)
          }
        } else
          for (const [tV, pV] of this.ML) XV(VV, tV, pV)
      }
      size() {
        return this.ML.size + this.pureOps.length
      }
      has() {
        return this.ML.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.ML.clear(), this.pureOps.length = 0
      }
      shift(VV) {
        const XV = new Map;
        for (const [PV, tV] of this.ML) XV.set(PV + VV, tV);
        this.ML = XV
      }
    }

    function HX(VV) {
      return 16843009 * ((VV = (858993459 & (VV -= VV >>> 1 & 1431655765)) + (VV >>> 2 & 858993459)) + (VV >>> 4) & 252645135) >>> 24
    }

    function mX(VV) {
      if (void 0 === VV) return 0;
      let XV = 0;
      for (let PV = 0, tV = VV.length; PV < tV; PV++) {
        const tV = VV[PV];
        tV < 32 && (XV |= 1 << tV)
      }
      return XV
    }

    function VP(VV) {
      const XV = VV.constructor;
      if (Object.prototype.hasOwnProperty.call(XV, EV)) return XV[EV];
      const PV = XV[Symbol.metadata],
        tV = MX.isValidInstance(VV),
        pV = (PV?.[rV]?.length ?? 0) > 0,
        fV = function(VV) {
          const XV = [],
            PV = [],
            tV = [],
            pV = [],
            fV = VV?.[FV];
          if (void 0 === fV) return {
            names: XV,
            types: PV,
            tags: tV,
            encoders: pV
          };
          const IV = VV[OV];
          for (let SV = 0; SV <= fV; SV++) {
            const fV = VV[SV];
            void 0 !== fV ? (XV[SV] = fV.name, PV[SV] = fV.type, tV[SV] = fV.tag, pV[SV] = IV?.[SV]) : (XV[SV] = void 0, PV[SV] = void 0, tV[SV] = void 0, pV[SV] = void 0)
          }
          return {
            names: XV,
            types: PV,
            tags: tV,
            encoders: pV
          }
        }(PV),
        IV = tV && !pV ? void 0 : XV[cV],
        SV = {
          encoder: XV[jV],
          filter: IV,
          metadata: PV,
          isSchema: tV,
          filterBitmask: tV ? mX(PV?.[rV]) : 0,
          hasAnyFullStateOnly: (PV?.[zV]?.length ?? 0) > 0,
          hasAnyUnreliable: (PV?.[dV]?.length ?? 0) > 0,
          hasAnyStream: (PV?.[uV]?.length ?? 0) > 0,
          hasAnyView: pV,
          fullStateOnlyBitmask: mX(PV?.[zV]),
          unreliableBitmask: mX(PV?.[dV]),
          streamBitmask: mX(PV?.[uV]),
          names: fV.names,
          types: fV.types,
          tags: fV.tags,
          encoders: fV.encoders
        };
      return Object.defineProperty(XV, EV, {
        value: SV,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), SV
    }

    function XP(VV, XV) {
      if (void 0 !== VV.parentRef && XV(VV.parentRef, VV._parentIndex)) return !0;
      for (let PV = VV.extraParents; void 0 !== PV; PV = PV.next)
        if (XV(PV.ref, PV.index)) return !0;
      return !1
    }
    const PP = (VV, XV) => {
        VV.isFieldUnreliable(XV) ? VV.ensureUnreliableRecorder().record(XV, pV.ADD) : VV.record(XV, pV.ADD)
      },
      tP = (VV, XV) => VV(XV);

    function pP(VV, XV, PV) {
      const tV = VV.refTarget;
      if (void 0 !== tV[wV]) {
        if (VV.isPatchOnly) return;
        if (Array.isArray(tV.items)) {
          const VV = tV.items;
          for (let tV = 0, pV = VV.length; tV < pV; tV++) void 0 !== VV[tV] && PV(XV, tV)
        } else if (void 0 !== tV.journal)
          for (const [VV, pV] of tV.journal.keyByIndex) tV.$items.has(pV) && PV(XV, VV);
        else if (void 0 !== tV.$items)
          for (const VV of tV.$items.keys()) PV(XV, VV)
      } else {
        const pV = VV.metadata;
        if (!pV) return;
        const fV = pV[FV] ?? -1,
          IV = pV[iV],
          SV = VV.encDescriptor.names;
        for (let VV = 0; VV <= fV; VV++) {
          const pV = SV[VV];
          if (void 0 === pV) continue;
          if (IV && IV.includes(VV)) continue;
          const fV = tV[pV];
          void 0 !== fV && null !== fV && PV(XV, VV)
        }
      }
    }

    function fP(VV, XV, PV, tV) {
      ! function(VV, XV, PV) {
        if (!XV) return;
        const tV = XV[TV],
          pV = !tV._isSchema;
        let fV;
        pV ? (XV = tV.parent, PV = tV.parentIndex, fV = XV?.[TV].metadata) : fV = tV.metadata;
        const IV = (fV?.[aV]?.includes(PV) ? EP : 0) | (fV?.[zV]?.includes(PV) ? OP : 0),
          SV = tV.flags & rP | IV,
          gV = VV.flags;
        VV.flags = gV | SV;
        SV & ~gV & OP && (VV.reset(), VV.unreliableRecorder?.reset());
        const jV = VV.root?.types;
        if (!jV?.hasFilters) return;
        const ZV = fV?.[rV]?.includes(PV) ?? !1,
          cV = fV?.[uV]?.includes(PV) ?? !1,
          bV = tV.isFiltered || ZV || cV;
        if (VV.isFiltered = bV, cV && !pV) {
          VV.isStreamCollection = !0;
          const XV = FX(VV.ref);
          if (void 0 === XV.priority) {
            const VV = MX.getStreamPriority(fV, PV);
            void 0 !== VV && (XV.priority = VV)
          }
          VV.root?.registerStream(VV.ref)
        }
        if (bV) {
          const XV = SP(VV);
          VV.isVisibilitySharedWithParent = tV.isFiltered && XV && !cV && (!ZV || pV && fV[PV].tag !== Lt)
        }
      }(VV, XV, PV), VV.isFullStateOnly || (VV.has() && VV.root?.enqueueChangeTree(VV), VV.unreliableRecorder?.has() && VV.root?.enqueueUnreliable(VV), VV.has() || VV.unreliableRecorder?.has() || VV.root?.enqueueChangeTree(VV))
    }

    function IP(VV) {
      const XV = VV.pendingFilterRefresh;
      for (let PV = 0; PV < XV.length; PV++) {
        const VV = XV[PV];
        0 !== (VV.flags & KP) && gP(VV)
      }
      XV.length = 0
    }

    function SP(VV) {
      return VV._isSchema || "string" !== typeof VV.refTarget[wV]
    }

    function gP(VV) {
      VV.flags &= ~KP;
      const XV = VV.root;
      if (void 0 === XV || void 0 === VV.parentRef) return;
      const PV = SP(VV);
      let tV = kP(VV, VV.parentRef, VV._parentIndex, PV);
      for (let fV = VV.extraParents; void 0 !== fV && tV !== bP; fV = fV.next) tV |= kP(VV, fV.ref, fV.index, PV);
      if (0 === tV) return;
      VV.isVisibilitySharedWithParent = 0 !== (tV & cP);
      const pV = 0 === (tV & ZP);
      pV !== VV.isFiltered && (VV.isFiltered = pV, pV || VV.isFullStateOnly || (VV.forEachLiveWithCtx(VV, PP), VV.has() && XV.enqueueChangeTree(VV), VV.unreliableRecorder?.has() && XV.enqueueUnreliable(VV)), VV.forEachChildWithCtx(VV, LP))
    }
    const jP = 1,
      ZP = 2,
      cP = 4,
      bP = jP | ZP | cP;

    function kP(VV, XV, PV, tV) {
      const pV = XV[TV];
      if (pV.root !== VV.root || ! function(VV, XV, PV) {
          const tV = XV.refTarget;
          if (XV.isArray) {
            const XV = tV.items,
              pV = XV[PV];
            if (void 0 !== pV && pV[TV] === VV) return !0;
            for (let PV = 0, tV = XV.length; PV < tV; PV++) {
              const tV = XV[PV];
              if (void 0 !== tV && tV[TV] === VV) return !0
            }
            return !1
          }
          const pV = XV.getValue(PV);
          return void 0 !== pV && pV[TV] === VV
        }(VV, pV, PV)) return 0;
      pV.flags & KP && gP(pV);
      let fV = jP;
      if (pV._isSchema) {
        void 0 !== pV.encDescriptor.tags[PV] || pV.isFieldStream(PV) || (pV.isFiltered ? tV && (fV |= cP) : fV |= ZP)
      } else if (pV.isFiltered) {
        if (tV && !pV.isStreamCollection) {
          const VV = pV.parent?.[TV];
          (VV?._isSchema ? VV.encDescriptor.tags[pV.parentIndex] : void 0) !== Lt && (fV |= cP)
        }
      } else fV |= ZP;
      return fV
    }
    const LP = (VV, XV, PV) => {
      gP(XV)
    };

    function TP(VV, XV, PV, tV) {
      if (VV.addParent(XV, tV), !PV) return;
      const pV = PV.add(VV);
      PV !== VV.root && (VV.root = PV, fP(VV, XV, tV));
      const fV = XV?.[TV];
      if (void 0 !== fV && void 0 !== fV.subscribedViews && void 0 !== XV[wV] && function(VV, XV, PV, tV) {
          const pV = VV.subscribedViews;
          if (void 0 === pV) return;
          const fV = VV.isStreamCollection,
            IV = fV ? VV.ref : void 0,
            SV = fV ? void 0 : PV[TV];
          for (let gV = 0, jV = pV.length; gV < jV; gV++) {
            let VV = pV[gV];
            for (; 0 !== VV;) {
              const PV = VV & -VV;
              VV ^= PV;
              const jV = 32 * gV + (31 - Math.clz32(PV)),
                ZV = tV.activeViews.get(jV),
                cV = ZV?.deref();
              void 0 !== cV ? fV ? aX(IV, jV, XV) : void 0 !== SV && cV.markVisible(SV) : pV[gV] &= ~PV
            }
          }
        }(fV, tV, VV.ref, PV), pV) {
        let XV = sP[YP];
        void 0 === XV && (XV = {
          parentRef: void 0,
          root: void 0
        }, sP[YP] = XV), XV.parentRef = VV.ref, XV.root = PV, YP++, nP(VV, XV, UP), YP--
      }
    }

    function wP(VV, XV, PV) {
      VV(XV, PV)
    }

    function nP(VV, XV, PV) {
      const tV = VV.refTarget;
      if (tV[wV]) {
        if ("string" !== typeof tV[wV]) {
          const VV = tV.items;
          if (void 0 !== VV)
            for (let tV = 0, pV = VV.length; tV < pV; tV++) {
              const pV = VV[tV];
              pV && PV(XV, pV[TV], tV)
            } else {
              const VV = tV.$items,
                pV = tV._collectionIndexes;
              for (const tV of VV.keys()) {
                const fV = VV.get(tV);
                fV && PV(XV, fV[TV], pV?.[tV] ?? tV)
              }
            }
        }
      } else {
        const pV = VV.metadata,
          fV = pV?.[KV];
        if (!fV) return;
        const IV = VV.encDescriptor.names;
        for (let VV = 0, SV = fV.length; VV < SV; VV++) {
          const pV = fV[VV],
            SV = tV[IV[pV]];
          SV && PV(XV, SV[TV], pV)
        }
      }
    }

    function eP(VV, XV, PV) {
      XV.root !== VV ? XV.setRoot(VV) : VV.add(XV)
    }
    const sP = [];
    let YP = 0;

    function UP(VV, XV, PV) {
      if (XV.root === VV.root) return VV.root.add(XV), void VV.root.moveNextToParent(XV);
      XV.setParent(VV.parentRef, VV.root, PV)
    }

    function CP(VV, XV, PV) {
      const tV = (3 & PV) << 3;
      return PV < 4 ? VV >>> tV & 255 : XV >>> tV & 255
    }
    const lP = (VV, XV, PV) => VV(XV, PV);
    const EP = 16,
      OP = 32,
      FP = 128,
      KP = 256,
      rP = EP | OP;
    class WP {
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
      set isFiltered(VV) {
        this.flags = VV ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(VV) {
        this.flags = VV ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(VV) {
        this.flags = VV ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(VV) {
        this.flags = VV ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & EP)
      }
      set isPatchOnly(VV) {
        this.flags = VV ? this.flags | EP : this.flags & ~EP
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & OP)
      }
      set isFullStateOnly(VV) {
        this.flags = VV ? this.flags | OP : this.flags & ~OP
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(VV) {
        this.flags = VV ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & FP)
      }
      set needsRestage(VV) {
        this.flags = VV ? this.flags | FP : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new yX(this.metadata?.[FV] ?? 0) : new xX), this.unreliableRecorder
      }
      isFieldUnreliable(VV) {
        const XV = this.encDescriptor;
        return !!XV.hasAnyUnreliable && (VV < 32 ? 0 !== (XV.unreliableBitmask & 1 << VV) : MX.hasUnreliableAtIndex(this.metadata, VV))
      }
      isFieldFullStateOnly(VV) {
        if (this.isFullStateOnly) return !0;
        const XV = this.encDescriptor;
        return !!XV.hasAnyFullStateOnly && (VV < 32 ? 0 !== (XV.fullStateOnlyBitmask & 1 << VV) : MX.hasFullStateOnlyAtIndex(this.metadata, VV))
      }
      isFieldStream(VV) {
        const XV = this.encDescriptor;
        return !!XV.hasAnyStream && (VV < 32 ? 0 !== (XV.streamBitmask & 1 << VV) : MX.hasStreamAtIndex(this.metadata, VV))
      }
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
        this.ref = VV, this.refTarget = XV;
        const PV = VP(VV);
        this.encDescriptor = PV, this.metadata = PV.metadata;
        const tV = PV.isSchema;
        if (this._isSchema = tV, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, tV) {
          const VV = this.metadata?.[FV] ?? 0;
          VV > 7 && (this.ops = new Uint8Array(VV + 1))
        } else this.collDirty = new Map
      }
      _opAt(VV) {
        const XV = this.ops;
        if (void 0 !== XV) return XV[VV];
        const PV = (3 & VV) << 3;
        return VV < 4 ? this.opsLow >>> PV & 255 : this.opsHigh >>> PV & 255
      }
      _opPut(VV, XV) {
        const PV = this.ops;
        if (void 0 !== PV) return void(PV[VV] = XV);
        const tV = (3 & VV) << 3,
          pV = ~(255 << tV);
        VV < 4 ? this.opsLow = this.opsLow & pV | XV << tV : this.opsHigh = this.opsHigh & pV | XV << tV
      }
      _markDirty(VV) {
        VV < 32 ? this.dirtyLow |= 1 << VV : this.dirtyHigh |= 1 << VV - 32
      }
      record(VV, XV) {
        if (this._isSchema) {
          const PV = this._opAt(VV);
          0 === PV ? this._opPut(VV, XV) : (PV === pV.DELETE || PV === pV.ADD && XV === pV.DELETE_AND_ADD) && this._opPut(VV, pV.DELETE_AND_ADD), this._markDirty(VV)
        } else {
          const PV = this.collDirty,
            tV = PV.get(VV);
          let fV;
          fV = void 0 === tV ? XV : tV === pV.DELETE || tV === pV.ADD && XV === pV.DELETE_AND_ADD ? pV.DELETE_AND_ADD : tV, PV.set(VV, fV)
        }
      }
      recordDelete(VV, XV) {
        this._isSchema ? (this._opPut(VV, XV), this._markDirty(VV)) : this.collDirty.set(VV, XV)
      }
      recordRaw(VV, XV) {
        this._isSchema ? (this._opPut(VV, XV), this._markDirty(VV)) : this.collDirty.set(VV, XV)
      }
      recordPure(VV) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, VV])
      }
      operationAt(VV) {
        if (this._isSchema) {
          const XV = this._opAt(VV);
          return 0 === XV ? void 0 : XV
        }
        return this.collDirty.get(VV)
      }
      setOperationAt(VV, XV) {
        if (this._isSchema) this._opPut(VV, XV);
        else {
          const PV = this.collDirty;
          PV.has(VV) && PV.set(VV, XV)
        }
      }
      forEach(VV) {
        this.forEachWithCtx(VV, lP)
      }
      forEachWithCtx(VV, XV) {
        if (this._isSchema) {
          let PV = this.dirtyLow,
            tV = this.dirtyHigh;
          const pV = this.ops;
          if (void 0 !== pV) {
            for (; 0 !== PV;) {
              const tV = PV & -PV,
                fV = 31 - Math.clz32(tV);
              PV ^= tV, XV(VV, fV, pV[fV])
            }
            for (; 0 !== tV;) {
              const PV = tV & -tV,
                fV = 31 - Math.clz32(PV) + 32;
              tV ^= PV, XV(VV, fV, pV[fV])
            }
          } else {
            const tV = this.opsLow,
              pV = this.opsHigh;
            for (; 0 !== PV;) {
              const fV = PV & -PV,
                IV = 31 - Math.clz32(fV);
              PV ^= fV, XV(VV, IV, CP(tV, pV, IV))
            }
          }
          return
        }
        const PV = this.collDirty,
          tV = this.collPureOps;
        if (void 0 !== tV && tV.length > 0) {
          let pV = 0,
            fV = 0;
          for (const [IV, SV] of PV) {
            for (; pV < tV.length && tV[pV][0] <= fV;) {
              const PV = tV[pV++][1];
              XV(VV, -PV, PV)
            }
            XV(VV, IV, SV), fV++
          }
          for (; pV < tV.length;) {
            const PV = tV[pV++][1];
            XV(VV, -PV, PV)
          }
        } else
          for (const [pV, fV] of PV) XV(VV, pV, fV)
      }
      size() {
        return this._isSchema ? HX(this.dirtyLow) + HX(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(VV, XV) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const PV = this.collDirty,
          tV = new Map,
          fV = !this.paused && !this.isFullStateOnly;
        if (VV > 0)
          for (const [pV, IV] of PV) pV < VV && tV.set(pV, IV);
        if (fV)
          for (let IV = 0; IV < XV; IV++) tV.set(VV + IV, pV.ADD);
        for (const [pV, IV] of PV) pV >= VV && tV.set(pV + XV, IV);
        this.collDirty = tV, fV && this.root?.enqueueChangeTree(this)
      }
      removeAt(VV, XV) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const PV = this.collDirty,
          tV = VV + XV;
        let pV = !1;
        for (const IV of PV.keys())
          if (IV >= tV) {
            pV = !0;
            break
          } if (!pV) {
          for (let XV = VV; XV < tV; XV++) PV.delete(XV);
          return
        }
        const fV = new Map;
        for (const [IV, SV] of PV) IV < VV ? fV.set(IV, SV) : IV >= tV && fV.set(IV - XV, SV);
        this.collDirty = fV
      }
      unshift(VV) {
        this.insertAt(0, VV)
      }
      setRoot(VV) {
        ! function(VV, XV) {
          VV.root = XV;
          const PV = XV.add(VV);
          fP(VV, VV.parent, VV.parentIndex), PV && nP(VV, XV, eP)
        }(this, VV)
      }
      setParent(VV, XV, PV) {
        TP(this, VV, XV, PV)
      }
      forEachChild(VV) {
        nP(this, VV, wP)
      }
      forEachChildWithCtx(VV, XV) {
        nP(this, VV, XV)
      }
      forEachLive(VV) {
        pP(this, VV, tP)
      }
      forEachLiveWithCtx(VV, XV) {
        pP(this, VV, XV)
      }
      operation(VV) {
        this.paused || this.isFullStateOnly || (this.recordPure(VV), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(VV, XV, PV) {
        if (!this.paused && !this.isFieldFullStateOnly(VV)) {
          if (this.isFieldUnreliable(VV) && !this.isNew) {
            const tV = this.ensureUnreliableRecorder();
            return PV ? tV.recordRaw(VV, XV) : tV.record(VV, XV), void this.root?.enqueueUnreliable(this)
          }
          PV ? this.recordRaw(VV, XV) : this.record(VV, XV), this.root?.enqueueChangeTree(this)
        }
      }
      change(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pV.ADD;
        this._routeAndRecord(VV, XV, !1)
      }
      indexedOperation(VV, XV) {
        this._routeAndRecord(VV, XV, !0)
      }
      getChange(VV) {
        return this.operationAt(VV)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(VV) {
        const XV = this.paused;
        this.paused = !0;
        try {
          return VV()
        } finally {
          this.paused = XV
        }
      }
      markDirty(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pV.ADD;
        const PV = this.paused;
        this.paused = !1;
        try {
          this.change(VV, XV)
        } finally {
          this.paused = PV
        }
      }
      getValue(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[bV](VV, XV)
      }
      delete(VV, XV) {
        if (void 0 === VV) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${VV}'`)
          } catch (Ip) {
            console.warn(Ip)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(VV)) return this.getValue(VV);
        const PV = this.isFieldUnreliable(VV) && !this.isNew;
        PV ? this.ensureUnreliableRecorder().recordDelete(VV, XV ?? pV.DELETE) : this.recordDelete(VV, XV ?? pV.DELETE);
        const tV = this.getValue(VV);
        return tV && tV[TV] && this.root?.remove(tV[TV]), PV ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), tV
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[eV]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[eV]?.()
      }
      discard() {
        this._isSchema || this.refTarget[eV]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const VV = VV => {
          if (VV < 0) return;
          const XV = this.getValue(VV);
          XV && XV[TV] && XV[TV].discardAll()
        };
        this.forEach(VV), this.unreliableRecorder?.forEach(VV), this.discard()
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
      addParent(VV, XV) {
        ! function(VV, XV, PV) {
          if (VV.parentRef) {
            if (VV.parentRef[TV] === XV[TV]) return void(VV._parentIndex = PV);
            if (XP(VV, ((VV, PV) => VV[TV] === XV[TV]))) return void(VV._parentIndex = PV)
          }
          void 0 === VV.parentRef ? (VV.parentRef = XV, VV._parentIndex = PV) : (VV.extraParents = {
            ref: VV.parentRef,
            index: VV._parentIndex,
            next: VV.extraParents
          }, VV.parentRef = XV, VV._parentIndex = PV)
        }(this, VV, XV)
      }
      setParentIndex(VV, XV) {
        ! function(VV, XV, PV) {
          if (void 0 !== VV.extraParents)
            if (VV.parentRef[TV] !== XV[TV]) {
              for (let tV = VV.extraParents; void 0 !== tV; tV = tV.next)
                if (tV.ref[TV] === XV[TV]) return void(tV.index = PV)
            } else VV._parentIndex = PV;
          else VV._parentIndex = PV
        }(this, VV, XV)
      }
      removeParent() {
        return function(VV, XV) {
          if (VV.parentRef && VV.parentRef[TV] === XV[TV]) return VV.extraParents ? (VV.parentRef = VV.extraParents.ref, VV._parentIndex = VV.extraParents.index, VV.extraParents = VV.extraParents.next) : (VV.parentRef = void 0, VV._parentIndex = void 0), !0;
          let PV = VV.extraParents,
            tV = null;
          for (; PV;) {
            if (PV.ref[TV] === XV[TV]) return tV ? tV.next = PV.next : VV.extraParents = PV.next, !0;
            tV = PV, PV = PV.next
          }
          return void 0 === VV.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(VV) {
        return function(VV, XV) {
          if (void 0 !== VV.parentRef && XV(VV.parentRef, VV._parentIndex)) return {
            ref: VV.parentRef,
            index: VV._parentIndex
          };
          for (let PV = VV.extraParents; void 0 !== PV; PV = PV.next)
            if (XV(PV.ref, PV.index)) return {
              ref: PV.ref,
              index: PV.index
            }
        }(this, VV)
      }
      hasParent(VV) {
        return XP(this, VV)
      }
      indexInParent(VV) {
        return function(VV, XV) {
          if (VV.parentRef && VV.parentRef[TV] === XV[TV]) return VV._parentIndex;
          for (let PV = VV.extraParents; void 0 !== PV; PV = PV.next)
            if (PV.ref[TV] === XV[TV]) return PV.index
        }(this, VV)
      }
      getAllParents() {
        return function(VV) {
          const XV = [];
          VV.parentRef && XV.push({
            ref: VV.parentRef,
            index: VV._parentIndex
          });
          let PV = VV.extraParents;
          for (; PV;) XV.push({
            ref: PV.ref,
            index: PV.index
          }), PV = PV.next;
          return XV
        }(this)
      }
    }
    class dP {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(VV) {
        this.ref = VV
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
      untracked(VV) {
        return VV()
      }
      markDirty() {}
      forEachChild(VV) {
        const XV = this.ref;
        if (XV[wV]) {
          if ("string" !== typeof XV[wV])
            for (const [PV, tV] of XV.entries()) tV && VV(tV[TV], XV._collectionIndexes?.[PV] ?? PV);
          return
        }
        const PV = XV.constructor,
          tV = PV?.[Symbol.metadata];
        if (!tV) return;
        const pV = tV[KV] ?? [];
        for (let fV = 0; fV < pV.length; fV++) {
          const PV = pV[fV],
            IV = XV[tV[PV].name];
          IV && VV(IV[TV], PV)
        }
      }
      forEachChildWithCtx(VV, XV) {
        this.forEachChild(((PV, tV) => XV(VV, PV, tV)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function aP(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
      var PV;
      Object.defineProperty(VV, TV, {
        value: (PV = XV, new dP(PV)),
        enumerable: !1,
        writable: !0
      })
    }

    function iP(VV, XV, PV, tV, fV, IV, gV) {
      void 0 !== gV ? gV(XV, tV, IV) : "string" === typeof PV ? XX[PV]?.(XV, tV, IV) : null != PV[Symbol.metadata] ? (XX.number(XV, tV[SV], IV), (fV & pV.ADD) === pV.ADD && VV.tryEncodeTypeId(XV, PV, tV.constructor, IV)) : XX.number(XV, tV[SV], IV)
    }
    const zP = function(VV, XV, PV, tV, fV, IV, SV, gV) {
        if (XV[IV.offset++] = 255 & (tV | fV), fV === pV.DELETE) return;
        const jV = PV.encDescriptor,
          ZV = PV.ref,
          cV = ZV[UV][tV] ?? ZV[jV.names[tV]];
        iP(VV, XV, jV.types[tV], cV, fV, IV, jV.encoders[tV])
      },
      uP = function(VV, XV, PV, tV, fV, IV) {
        if (XV[IV.offset++] = 255 & fV, XX.number(XV, tV, IV), fV === pV.DELETE) return;
        const SV = PV.ref;
        if ((fV & pV.ADD) === pV.ADD) {
          const VV = SV.$indexes.get(tV);
          XX.string(XV, VV, IV)
        }
        iP(VV, XV, SV[wV], SV[bV](tV), fV, IV)
      },
      vP = function(VV, XV, PV, tV, fV, IV) {
        if (XV[IV.offset++] = 255 & fV, XX.number(XV, tV, IV), fV === pV.DELETE) return;
        const SV = PV.ref;
        iP(VV, XV, SV[wV], SV[bV](tV), fV, IV)
      },
      DP = function(VV, XV, PV, tV, fV, IV) {
        const SV = PV.ref;
        (fV & pV.ADD) === pV.ADD && "function" === typeof SV.set ? uP(VV, XV, PV, tV, fV, IV) : vP(VV, XV, PV, tV, fV, IV)
      },
      BP = function(VV, XV, PV, tV, fV, IV, gV, jV) {
        const ZV = PV.refTarget,
          cV = ZV[wV],
          kV = "string" !== typeof cV;
        let LV;
        if (jV && PV.isFiltered && kV) {
          const VV = ZV.tmpItems[tV];
          if (!VV) return;
          if (LV = VV[SV], fV === pV.DELETE) fV = pV.DELETE_BY_REFID;
          else if ((fV & pV.ADD) === pV.ADD) fV = pV.ADD_BY_REFID;
          else if ((fV & pV.MOVE) === pV.MOVE) return
        } else if (fV === pV.DELETE && kV) {
          const VV = ZV.tmpItems[tV];
          if (!VV) return;
          LV = VV[SV], fV = pV.DELETE_BY_REFID
        } else LV = tV;
        if (XV[IV.offset++] = 255 & fV, XX.number(XV, LV, IV), fV === pV.DELETE || fV === pV.DELETE_BY_REFID) return;
        iP(VV, XV, cV, ZV[bV](tV, gV), fV, IV)
      };

    function QP(VV, XV, PV, tV, fV, IV, gV) {
      const jV = VV.resyncVisited;
      let ZV = jV.get(VV.currentRefId);
      if (void 0 === ZV && jV.set(VV.currentRefId, ZV = new Set), ZV.add(tV), void 0 !== fV && PV === pV.ADD && fV !== IV) {
        const PV = fV[SV];
        void 0 !== PV && (VV.root.removeRef(PV), gV?.push({
          ref: XV,
          refId: VV.currentRefId,
          op: pV.DELETE,
          dynamicIndex: tV,
          value: void 0,
          previousValue: fV
        }))
      }
    }

    function oP(VV, XV, PV, tV) {
      const pV = XV[SV];
      if (void 0 === pV || PV.has(pV)) return;
      PV.add(pV);
      const fV = XV.constructor[Symbol.metadata],
        IV = fV?.[KV];
      if (void 0 === IV) return;
      const gV = fV[aV];
      for (let SV = 0; SV < IV.length; SV++) {
        const pV = IV[SV];
        if (void 0 !== gV && gV.includes(pV)) continue;
        const jV = fV[pV],
          ZV = XV[jV.name];
        ZV && (rt.is(jV.type) ? oP(VV, ZV, PV, tV) : hP(VV, ZV, PV, tV))
      }
    }

    function hP(VV, XV, PV, tV) {
      const fV = XV[nV] ?? XV,
        IV = fV[SV];
      if (void 0 === IV || PV.has(IV)) return;
      PV.add(IV);
      const gV = VV.resyncVisited.get(IV);
      if (void 0 === gV) return;
      const jV = VV.root;
      fV[LV](gV, ((VV, PV) => {
        tV?.push({
          ref: XV,
          refId: IV,
          op: pV.DELETE,
          dynamicIndex: PV,
          value: void 0,
          previousValue: VV
        });
        const fV = VV?.[SV];
        void 0 !== fV && jV.removeRef(fV)
      }), (XV => {
        rt.isSchema(XV) && oP(VV, XV, PV, tV)
      }))
    }
    const qP = 1,
      GP = 2,
      JP = 3,
      NP = 4,
      RP = 5;

    function MP(VV, XV, PV, tV, fV, IV, gV, jV, ZV) {
      const cV = VV.root;
      let bV;
      if ((XV & pV.DELETE) === pV.DELETE) {
        const VV = fV?.[SV];
        void 0 !== VV && cV.removeRef(VV), XV !== pV.DELETE_AND_ADD && PV[kV](tV), bV = void 0
      }
      if (XV === pV.DELETE);
      else if ("string" === typeof IV) bV = sX[IV](gV, jV);
      else if (vX(IV)) bV = function(VV, XV, PV) {
        return BX(VV, (0, sX[VV.wire])(XV, PV))
      }(IV.quantized, gV, jV);
      else if (rt.is(IV)) {
        const PV = sX.number(gV, jV);
        if (bV = cV.refs.get(PV), (XV & pV.ADD) === pV.ADD) {
          const tV = VV.getInstanceType(gV, jV, IV);
          bV || (bV = VV.createInstanceOfType(tV)), cV.addRef(PV, bV, bV !== fV || XV === pV.DELETE_AND_ADD && bV === fV)
        }
      } else {
        const PV = (LV = Object.keys(IV)[0], YX[LV]),
          tV = sX.number(gV, jV);
        null !== VV.resyncVisited && function(VV, XV) {
          const PV = VV.resyncVisited;
          PV.has(XV) || PV.set(XV, new Set)
        }(VV, tV);
        const kV = cV.refs.has(tV) ? fV || cV.refs.get(tV) : PV.constructor.initializeForDecoder();
        if (bV = kV.clone(!0), bV[wV] = Object.values(IV)[0], fV) {
          let VV = fV[SV];
          if (void 0 !== VV && tV !== VV) {
            (XV & pV.DELETE) !== pV.DELETE && cV.removeRef(VV);
            const PV = fV.entries();
            let tV;
            for (;
              (tV = PV.next()) && !tV.done;) {
              const [XV, PV] = tV.value;
              "object" === typeof PV && (VV = PV[SV]), ZV?.push({
                ref: fV,
                refId: VV,
                op: pV.DELETE,
                field: XV,
                value: void 0,
                previousValue: PV
              })
            }
          }
        }
        cV.addRef(tV, bV, kV !== fV || XV === pV.DELETE_AND_ADD && kV === fV)
      }
      var LV;
      return bV
    }
    const AP = function(VV, XV, PV, tV, pV) {
        const fV = XV[PV.offset++],
          IV = tV.constructor[Symbol.metadata],
          SV = fV >> 6 << 6,
          gV = fV % (SV || 255),
          jV = IV[gV];
        if (void 0 === jV) return console.warn("@colyseus/schema: field not defined at", {
          index: gV,
          ref: tV.constructor.name,
          metadata: IV
        }), -1;
        const ZV = !0 === jV.deprecated,
          cV = ZV ? void 0 : tV[bV](gV),
          kV = MP(VV, SV, tV, gV, cV, jV.type, XV, PV, pV);
        ZV || (null !== kV && void 0 !== kV && (tV[jV.name] = kV), cV !== kV && pV?.push({
          ref: tV,
          refId: VV.currentRefId,
          op: SV,
          field: jV.name,
          value: kV,
          previousValue: cV
        }))
      },
      yP = function(VV, XV, PV, tV, fV) {
        const IV = tV[nV] ?? tV,
          SV = XV[PV.offset++];
        if (SV === pV.CLEAR) return VV.removeChildRefs(IV, fV), void IV.clear();
        const gV = sX.number(XV, PV),
          jV = IV[wV],
          ZV = IV.constructor.COLLECTION_KIND;
        let cV;
        (SV & pV.ADD) === pV.ADD ? ZV === qP ? (cV = sX.string(XV, PV), IV.setIndex(gV, cV)) : cV = gV : cV = IV.getIndex(gV);
        const kV = IV[bV](gV),
          LV = MP(VV, SV, tV, gV, kV, jV, XV, PV, fV);
        if (null !== VV.resyncVisited && QP(VV, tV, SV, cV, kV, LV, fV), null !== LV && void 0 !== LV) switch (ZV) {
          case qP:
            IV.$items.set(cV, LV);
            break;
          case GP:
            IV.$setAt(gV, LV, null !== VV.resyncVisited && SV === pV.ADD ? pV.REPLACE : SV);
            break;
          case JP:
          case NP:
          case RP:
            IV.$items.has(gV) || (IV.$items.set(gV, LV), "number" === typeof IV.$refId && gV >= IV.$refId && (IV.$refId = gV + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${IV.constructor?.name} \u2014 item at index ${gV} was not stored.`)
        }
        kV !== LV && fV?.push({
          ref: tV,
          refId: VV.currentRefId,
          op: SV,
          dynamicIndex: cV,
          value: LV,
          previousValue: kV
        })
      },
      xP = function(VV, XV, PV, tV, fV) {
        const IV = tV[nV] ?? tV;
        let SV, gV = XV[PV.offset++];
        if (gV === pV.CLEAR) return VV.removeChildRefs(IV, fV), void IV.clear();
        if (gV === pV.REVERSE) return void IV.items.reverse();
        if (gV === pV.DELETE_BY_REFID) {
          const gV = sX.number(XV, PV),
            jV = VV.root.refs.get(gV);
          if (void 0 === jV) return;
          if (VV.root.removeRef(gV), SV = IV.findIndex((VV => VV === jV)), -1 === SV) return;
          return IV[kV](SV), void fV?.push({
            ref: tV,
            refId: VV.currentRefId,
            op: pV.DELETE,
            dynamicIndex: SV,
            value: void 0,
            previousValue: jV
          })
        }
        if (gV === pV.ADD_BY_REFID) {
          const tV = sX.number(XV, PV),
            pV = VV.root.refs.get(tV);
          pV && (SV = IV.findIndex((VV => VV === pV))), -1 !== SV && void 0 !== SV || (SV = IV.length)
        } else SV = sX.number(XV, PV);
        const jV = IV[wV];
        let ZV = SV;
        const cV = IV.items[SV],
          bV = MP(VV, gV, tV, SV, cV, jV, XV, PV, fV);
        null !== VV.resyncVisited && QP(VV, tV, gV, SV, cV, bV, fV), null !== bV && void 0 !== bV && bV !== cV && IV.$setAt(SV, bV, null !== VV.resyncVisited && gV === pV.ADD ? pV.REPLACE : gV), cV !== bV && fV?.push({
          ref: tV,
          refId: VV.currentRefId,
          op: gV,
          dynamicIndex: ZV,
          value: bV,
          previousValue: cV
        })
      };
    class HP extends Error {}

    function mP(VV, XV, PV, tV) {
      if (!(VV instanceof XV)) throw new HP(`a '${XV.name}' was expected, but '${VV&&VV.constructor.name}' was provided in ${PV.constructor.name}#${tV}`)
    }
    const Vt = (VV, XV) => {
        const PV = VV.toString(),
          tV = XV.toString();
        return PV < tV ? -1 : PV > tV ? 1 : 0
      },
      Xt = {
        get: (VV, XV) => "symbol" === typeof XV || isNaN(XV) ? Reflect.get(VV, XV) : VV.items[XV],
        set: (VV, XV, PV) => {
          if ("symbol" !== typeof XV && !isNaN(XV)) {
            if (void 0 === PV || null === PV) VV.$deleteAt(XV);
            else {
              let tV;
              if (PV[TV]) {
                mP(PV, VV[wV], VV, XV);
                const fV = VV.items[XV];
                VV.isMovingItems ? (tV = VV.$wireIndex(Number(XV)), void 0 !== fV ? PV[TV].isNew ? VV[TV].indexedOperation(tV, pV.MOVE_AND_ADD) : (VV[TV].getChange(tV) & pV.DELETE) === pV.DELETE ? VV[TV].indexedOperation(tV, pV.DELETE_AND_MOVE) : VV[TV].indexedOperation(tV, pV.MOVE) : PV[TV].isNew && VV[TV].indexedOperation(tV, pV.ADD), PV[TV].setParent(VV, VV[TV].root, tV)) : tV = VV.$changeAt(Number(XV), PV), void 0 !== fV && fV[TV].root?.remove(fV[TV])
              } else tV = VV.$changeAt(Number(XV), PV);
              VV.items[XV] = PV, void 0 !== tV && (VV.tmpItems[tV] = PV)
            }
            return !0
          }
          return Reflect.set(VV, XV, PV)
        },
        deleteProperty: (VV, XV) => ("number" === typeof XV ? VV.$deleteAt(XV) : delete VV[XV], !0),
        has: (VV, XV) => "symbol" === typeof XV || isNaN(Number(XV)) ? Reflect.has(VV, XV) : Reflect.has(VV.items, XV)
      };
    class Pt {
      [TV];
      [SV];
      [nV];
      [wV];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[jV] = BP;
      static[ZV] = xP;
      static COLLECTION_KIND = GP;
      static[cV](VV, XV, PV) {
        if (!PV) return !0;
        const tV = VV[nV] ?? VV;
        return "string" === typeof tV[wV] || PV.isChangeTreeVisible(tV.tmpItems[XV]?.[TV])
      }
      static is(VV) {
        return Array.isArray(VV) || void 0 !== VV.array
      }
      static from(VV) {
        return new Pt(...Array.from(VV))
      }
      constructor() {
        this[wV] = void 0, this[nV] = this;
        const VV = new Proxy(this, Xt);
        return Object.defineProperty(this, TV, {
          value: new WP(VV, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), VV
      }
      static initializeForDecoder() {
        const VV = Object.create(Pt.prototype);
        VV.items = [], VV.isMovingItems = !1, VV._needsCompaction = !1, VV[wV] = void 0, VV[nV] = VV;
        const XV = new Proxy(VV, Xt);
        return aP(VV, XV), XV
      }
      set length(VV) {
        0 === VV ? this.clear() : VV < this.items.length ? this.splice(VV, this.length - VV) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[TV].pause()
      }
      resumeTracking() {
        this[TV].resume()
      }
      untracked(VV) {
        return this[TV].untracked(VV)
      }
      get isTrackingPaused() {
        return this[TV].paused
      }
      push() {
        const VV = this[nV],
          XV = VV.items,
          PV = VV.tmpItems,
          tV = VV[TV],
          fV = VV[wV];
        let IV = PV.length;
        for (let SV = 0, gV = arguments.length; SV < gV; SV++, IV++) {
          const gV = SV < 0 || arguments.length <= SV ? void 0 : arguments[SV];
          if (void 0 === gV || null === gV) return;
          "object" === typeof gV && fV && mP(gV, fV, VV, SV), tV.indexedOperation(IV, pV.ADD), XV.push(gV), PV.push(gV), gV[TV]?.setParent(this, tV.root, IV)
        }
        return IV
      }
      pop() {
        const VV = this[nV],
          XV = VV.tmpItems,
          PV = VV.deletedIndexes;
        let tV = -1;
        for (let fV = XV.length - 1; fV >= 0; fV--)
          if (!0 !== PV[fV]) {
            tV = fV;
            break
          } if (tV < 0) return;
        const pV = VV.$isUnsentAdd(tV);
        return VV[TV].delete(tV), pV ? VV.$cancelAdd(tV) : PV[tV] = !0, VV.items.pop()
      }
      at(VV) {
        return VV < 0 && (VV += this.length), this.items[VV]
      }
      $wireIndex(VV) {
        const XV = this.deletedIndexes;
        if (0 === XV.length) return VV;
        const PV = this.tmpItems;
        let tV = 0;
        for (let pV = 0; pV < PV.length; pV++)
          if (!0 !== XV[pV]) {
            if (tV === VV) return pV;
            tV++
          } return PV.length + (VV - tV)
      }
      $isUnsentAdd(VV) {
        const XV = this[TV];
        return 0 === (576 & XV.flags) && !XV.paused && "string" !== typeof this[wV] && XV.operationAt(VV) === pV.ADD
      }
      $cancelAdd(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const PV = this[TV],
          tV = this.tmpItems[VV];
        this.tmpItems.splice(VV, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(VV, 1), PV.removeAt(VV, 1);
        const pV = tV?.[TV];
        void 0 !== pV && void 0 === pV.root && pV.removeParent(this), XV && this.$reindexChildren(VV)
      }
      $reindexChildren(VV, XV) {
        if (!this[TV].hasFilteredFields) return;
        if ("string" === typeof this[wV]) return;
        const PV = this.tmpItems,
          tV = PV.length;
        if (void 0 !== XV)
          for (; VV < tV && PV[VV] === XV[VV];) VV++;
        for (let pV = VV; pV < tV; pV++) PV[pV]?.[TV]?.setParentIndex(this, pV)
      }
      $changeAt(VV, XV) {
        if (void 0 === XV || null === XV) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[VV] === XV) return;
        const PV = void 0 !== this.items[VV] ? "object" === typeof XV ? pV.DELETE_AND_ADD : pV.REPLACE : pV.ADD,
          tV = this.$wireIndex(VV),
          fV = this[TV];
        return fV.change(tV, PV), XV[TV]?.setParent(this, fV.root, tV), tV
      }
      $deleteAt(VV, XV) {
        this[TV].delete(this.$wireIndex(VV), XV)
      }
      $setAt(VV, XV, PV) {
        PV === pV.ADD && void 0 !== this.items[VV] ? this.items.splice(VV, 0, XV) : PV === pV.DELETE_AND_MOVE ? (this.items.splice(VV, 1), this.items[VV] = XV) : (VV > this.items.length && (this._needsCompaction = !0), this.items[VV] = XV)
      }
      clear() {
        const VV = this[nV];
        if (0 === VV.items.length) return;
        const XV = VV[TV];
        XV.forEachChild(((VV, PV) => {
          XV.root?.remove(VV)
        })), XV.discard(), XV.operation(pV.CLEAR), VV.items.length = 0, VV.tmpItems.length = 0
      } [sV]() {
        const VV = this[nV] ?? this,
          XV = VV[TV];
        if (XV.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const PV = VV.items;
        for (let tV = 0; tV < PV.length; tV++) PV[tV]?.[sV]?.();
        VV.items.length = 0, VV.tmpItems.length = 0, VV.deletedIndexes.length = 0, XV.recycle(), VV[SV] = void 0
      }
      concat() {
        return new Pt(...this.items.concat(...arguments))
      }
      join(VV) {
        return this.items.join(VV)
      }
      reverse() {
        const VV = this[nV],
          XV = VV[TV];
        if (XV.has() || VV.deletedIndexes.length > 0) {
          const XV = VV.items.slice().reverse();
          return this.clear(), this.push(...XV), this
        }
        return XV.operation(pV.REVERSE), VV.items.reverse(), VV.tmpItems.reverse(), VV.$reindexChildren(0), this
      }
      shift() {
        const VV = this[nV],
          XV = VV.items;
        if (0 === XV.length) return;
        const PV = VV[TV],
          tV = VV.deletedIndexes;
        let fV = 0;
        for (; !0 === tV[fV];) fV++;
        const IV = VV.$isUnsentAdd(fV);
        return PV.delete(fV, pV.DELETE), IV ? VV.$cancelAdd(fV) : tV[fV] = !0, XV.shift()
      }
      slice(VV, XV) {
        const PV = new Pt;
        return PV.push(...this.items.slice(VV, XV)), PV
      }
      sort() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vt;
        const XV = this[nV];
        XV.isMovingItems = !0;
        const PV = XV[TV];
        return XV.items.sort(VV).forEach(((VV, XV) => PV.change(XV, pV.REPLACE))), XV.tmpItems.sort(VV), XV.$reindexChildren(0), XV.isMovingItems = !1, this
      }
      splice(VV, XV) {
        const PV = this[nV],
          tV = PV[TV],
          fV = PV.items,
          IV = PV.tmpItems,
          SV = PV.deletedIndexes,
          gV = fV.length,
          jV = IV.length;
        for (var ZV = arguments.length, cV = new Array(ZV > 2 ? ZV - 2 : 0), bV = 2; bV < ZV; bV++) cV[bV - 2] = arguments[bV];
        const kV = cV.length,
          LV = [];
        for (let pV = 0; pV < jV; pV++) !0 !== SV[pV] && LV.push(pV);
        let wV;
        if (gV > VV) {
          void 0 === XV && (XV = gV - VV);
          for (let fV = VV; fV < VV + XV; fV++) {
            const VV = LV[fV],
              XV = PV.$isUnsentAdd(VV);
            tV.delete(VV, pV.DELETE), XV ? (wV ??= []).push(VV) : SV[VV] = !0
          }
        } else XV = 0;
        if (kV > 0) {
          const fV = LV[VV] ?? gV,
            jV = Math.min(kV, XV);
          for (let VV = 0; VV < jV; VV++) {
            const XV = fV + VV;
            let PV;
            const gV = void 0 !== wV ? wV.indexOf(XV) : -1; - 1 !== gV ? (wV.splice(gV, 1), PV = pV.ADD) : PV = SV[XV] ? pV.DELETE_AND_ADD : pV.ADD, tV.indexedOperation(XV, PV), IV[XV] = cV[VV], SV[XV] = !1, cV[VV][TV]?.setParent(this, tV.root, XV)
          }
          const ZV = kV - jV;
          if (ZV > 0) {
            const VV = fV + jV;
            tV.insertAt(VV, ZV);
            for (let XV = 0; XV < ZV; XV++) cV[jV + XV][TV]?.setParent(this, tV.root, VV + XV);
            SV.length > 0 && SV.splice(VV, 0, ...new Array(ZV).fill(!1)), IV.splice(VV, 0, ...cV.slice(jV)), PV.$reindexChildren(VV + ZV)
          }
        }
        if (void 0 !== wV && wV.length > 0) {
          for (let VV = wV.length - 1; VV >= 0; VV--) PV.$cancelAdd(wV[VV], !1);
          PV.$reindexChildren(wV[0])
        }
        return tV.root?.enqueueChangeTree(tV), fV.splice(VV, XV, ...cV)
      }
      unshift() {
        const VV = this[nV],
          XV = VV[TV];
        XV.unshift(arguments.length);
        for (let tV = 0; tV < arguments.length; tV++)(tV < 0 || arguments.length <= tV ? void 0 : arguments[tV])?.[TV]?.setParent(this, XV.root, tV);
        const PV = VV.deletedIndexes;
        return PV.length > 0 && PV.unshift(...new Array(arguments.length).fill(!1)), VV.tmpItems.unshift(...arguments), VV.$reindexChildren(arguments.length), VV.items.unshift(...arguments)
      }
      indexOf(VV, XV) {
        return this.items.indexOf(VV, XV)
      }
      lastIndexOf(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(VV, XV)
      }
      every(VV, XV) {
        return this.items.every(VV, XV)
      }
      some(VV, XV) {
        return this.items.some(VV, XV)
      }
      forEach(VV, XV) {
        return this.items.forEach(VV, XV)
      }
      map(VV, XV) {
        return this.items.map(VV, XV)
      }
      filter(VV, XV) {
        return this.items.filter(VV, XV)
      }
      reduce(VV, XV) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(VV, XV) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(VV, XV) {
        return this.items.find(VV, XV)
      }
      findIndex(VV, XV) {
        return this.items.findIndex(VV, XV)
      }
      fill(VV, XV, PV) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(VV, XV, PV) {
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
        return Pt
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
      includes(VV, XV) {
        return this.items.includes(VV, XV)
      }
      flatMap(VV, XV) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(VV) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(VV, XV) {
        const PV = this.items.slice();
        return VV < 0 && (VV += this.length), PV[VV] = XV, new Pt(...PV)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(VV) {
        return this.items.slice().sort(VV)
      }
      toSpliced(VV, XV) {
        for (var PV = arguments.length, tV = new Array(PV > 2 ? PV - 2 : 0), pV = 2; pV < PV; pV++) tV[pV - 2] = arguments[pV];
        const fV = this.items.slice();
        return fV.splice.apply(fV, arguments), fV
      }
      shuffle() {
        return this.move((VV => {
          let XV = this.items.length;
          for (; 0 != XV;) {
            let VV = Math.floor(Math.random() * XV);
            XV--, [this[XV], this[VV]] = [this[VV], this[XV]]
          }
        }))
      }
      move(VV) {
        return this.isMovingItems = !0, VV(this), this.isMovingItems = !1, this
      } [bV](VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const PV = this[nV] ?? this;
        return XV || PV.deletedIndexes[VV] ? PV.items[VV] : PV.tmpItems[VV] || PV.items[VV]
      } [kV](VV) {
        const XV = this[nV] ?? this;
        XV.items[VV] = void 0, XV._needsCompaction = !0
      } [eV]() {
        const VV = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, VV), this.deletedIndexes.length = 0)
      } [YV]() {
        const VV = this[nV] ?? this;
        VV._needsCompaction && (VV._needsCompaction = !1, VV.items = VV.items.filter((VV => void 0 !== VV)))
      } [LV](VV, XV, PV) {
        const tV = this[nV] ?? this,
          pV = tV.items;
        let fV = !1;
        for (let IV = 0; IV < pV.length; IV++) {
          const SV = pV[IV];
          VV.has(IV) ? PV(SV) : (fV = !0, XV(SV, IV), tV[kV](IV))
        }
        fV && tV[YV]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((VV => "function" === typeof VV.toJSON ? VV.toJSON() : VV))
      }
      clone(VV) {
        let XV;
        return VV ? (XV = new Pt, XV.push(...this.items)) : XV = new Pt(...this.map((VV => VV[TV] ? VV.clone() : VV))), XV
      }
    }
    CX("array", {
      constructor: Pt
    });
    class tt {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(VV) {
        const XV = this.indexByKey[VV];
        return void 0 === XV ? void 0 : XV
      }
      assign(VV) {
        const XV = this.nextIndex++;
        return this.indexByKey[VV] = XV, this.keyByIndex.set(XV, VV), XV
      }
      snapshot(VV, XV) {
        (this.snapshots ??= new Map).set(VV, XV)
      }
      forgetSnapshot(VV) {
        this.snapshots?.delete(VV)
      }
      snapshotAt(VV) {
        return this.snapshots?.get(VV)
      }
      setIndex(VV, XV) {
        this.keyByIndex.set(VV, XV), this.indexByKey[XV] = VV
      }
      keyOf(VV) {
        return this.keyByIndex.get(VV)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [VV] of this.snapshots) {
            const XV = this.keyByIndex.get(VV);
            void 0 !== XV && (delete this.indexByKey[XV], this.keyByIndex.delete(VV))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class pt {
      [TV];
      [SV];
      childType;
      [wV];
      $items = new Map;
      journal = new tt;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(VV) {
        (this._stream ??= OX()).maxPerTick = VV
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(VV) {
        (this._stream ??= OX()).priority = VV
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[jV] = uP;
      static[ZV] = yP;
      static COLLECTION_KIND = qP;
      static[cV](VV, XV, PV) {
        if (!PV || "string" === typeof VV[wV]) return !0;
        const tV = VV[bV](XV) ?? VV.journal.snapshotAt(XV);
        return PV.isChangeTreeVisible(tV[TV])
      }
      static is(VV) {
        return void 0 !== VV.map
      }
      constructor(VV) {
        if (Object.defineProperty(this, TV, {
            value: new WP(this),
            enumerable: !1,
            writable: !0
          }), this[wV] = void 0, VV)
          if (VV instanceof Map || VV instanceof pt) VV.forEach(((VV, XV) => this.set(XV, VV)));
          else
            for (const XV in VV) this.set(XV, VV[XV])
      }
      static initializeForDecoder() {
        const VV = Object.create(pt.prototype);
        return VV.$items = new Map, VV.journal = new tt, VV[wV] = void 0, aP(VV), VV
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return pt
      }
      set(VV, XV) {
        if (void 0 === XV || null === XV) throw new Error(`MapSchema#set('${VV}', ${XV}): trying to set ${XV} value on '${VV}'.`);
        "object" === typeof XV && this[wV] && mP(XV, this[wV], this, VV), VV = VV.toString();
        const PV = this[TV],
          tV = void 0 !== XV[TV],
          fV = this.journal;
        let IV, SV = fV.indexOf(VV);
        if (void 0 !== SV) {
          IV = pV.REPLACE;
          const PV = this.$items.get(VV);
          if (PV === XV) return;
          tV && (IV = pV.DELETE_AND_ADD, void 0 !== PV && PV[TV].root?.remove(PV[TV])), void 0 !== fV.snapshotAt(SV) && fV.forgetSnapshot(SV)
        } else SV = fV.assign(VV), IV = pV.ADD;
        return this.$items.set(VV, XV), IV === pV.ADD && PV.isStreamCollection ? void 0 !== PV.root && KX(this, PV.root, SV) : PV.change(SV, IV), tV && XV[TV].setParent(this, PV.root, SV), this
      }
      get(VV) {
        return this.$items.get(VV)
      }
      getOrInsert(VV, XV) {
        return this.$items.has(VV) ? this.$items.get(VV) : (this.set(VV, XV), XV)
      }
      getOrInsertComputed(VV, XV) {
        if (this.$items.has(VV)) return this.$items.get(VV);
        const PV = XV(VV);
        return this.set(VV, PV), PV
      }
      delete(VV) {
        if (!this.$items.has(VV)) return !1;
        const XV = this.journal.indexOf(VV),
          PV = this.$items.get(VV),
          tV = this[TV];
        if (tV.isStreamCollection) {
          const pV = tV.root;
          let fV = !1;
          return void 0 !== pV && (fV = rX(this, pV, this[SV], XV)), void 0 !== PV?.[TV] && pV?.remove(PV[TV]), this.$items.delete(VV), fV || this.journal.snapshot(XV, PV), !0
        }
        return this.journal.snapshot(XV, PV), tV.delete(XV), this.$items.delete(VV)
      }
      clear() {
        const VV = this[TV];
        VV.discard(), VV.forEachChild(((XV, PV) => {
          VV.root?.remove(XV)
        })), this.journal.reset(), this.$items.clear(), VV.operation(pV.CLEAR)
      } [sV]() {
        const VV = this[TV];
        if (VV.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((VV => VV?.[sV]?.())), this.$items.clear(), this.journal.reset(), VV.recycle(), this[SV] = void 0
      }
      has(VV) {
        return this.$items.has(VV)
      }
      forEach(VV) {
        this.$items.forEach(VV)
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
        this[TV].pause()
      }
      resumeTracking() {
        this[TV].resume()
      }
      untracked(VV) {
        return this[TV].untracked(VV)
      }
      get isTrackingPaused() {
        return this[TV].paused
      }
      setIndex(VV, XV) {
        this.journal.setIndex(VV, XV)
      }
      getIndex(VV) {
        return this.journal.keyOf(VV)
      } [bV](VV) {
        const XV = this.journal.keyOf(VV);
        return void 0 !== XV ? this.$items.get(XV) : void 0
      } [kV](VV) {
        const XV = this.journal.keyOf(VV);
        void 0 !== XV && (this.$items.delete(XV), this.journal.keyByIndex.delete(VV))
      } [LV](VV, XV, PV) {
        let tV = null;
        if (this.$items.forEach(((pV, fV) => {
            VV.has(fV) ? PV(pV) : ((tV ??= new Set).add(fV), XV(pV, fV))
          })), null !== tV) {
          tV.forEach((VV => {
            this.$items.delete(VV), delete this.journal.indexByKey[VV]
          }));
          const VV = [];
          this.journal.keyByIndex.forEach(((XV, PV) => {
            tV.has(XV) && VV.push(PV)
          }));
          for (let XV = 0; XV < VV.length; XV++) this.journal.keyByIndex.delete(VV[XV])
        }
      } [eV]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(VV) {
        iX(this, VV)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (VV => {
          let [XV, PV] = VV;
          return [XV, "function" === typeof PV.toJSON ? PV.toJSON() : PV]
        })))
      }
      clone(VV) {
        let XV;
        return VV ? XV = Object.assign(new pt, this) : (XV = new pt, this.forEach(((VV, PV) => {
          VV[TV] ? XV.set(PV, VV.clone()) : XV.set(PV, VV)
        }))), XV
      }
    }
    CX("map", {
      constructor: pt
    });
    class ft {
      [TV];
      [SV];
      [wV];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(VV) {
        (this._stream ??= OX()).maxPerTick = VV
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(VV) {
        (this._stream ??= OX()).priority = VV
      }
      static[jV] = vP;
      static[ZV] = yP;
      static COLLECTION_KIND = NP;
      static[cV](VV, XV, PV) {
        return !PV || "string" === typeof VV[wV] || PV.isChangeTreeVisible((VV[bV](XV) ?? VV.deletedItems[XV])[TV])
      }
      static is(VV) {
        return void 0 !== VV.collection
      }
      constructor(VV) {
        Object.defineProperty(this, TV, {
          value: new WP(this),
          enumerable: !1,
          writable: !0
        }), this[wV] = void 0, VV && VV.forEach((VV => this.add(VV)))
      }
      static initializeForDecoder() {
        const VV = Object.create(ft.prototype);
        return VV.$items = new Map, VV.deletedItems = {}, VV.$refId = 0, VV[wV] = void 0, aP(VV), VV
      }
      add(VV) {
        const XV = this.$refId++,
          PV = this[TV];
        return this.$items.set(XV, VV), PV.isStreamCollection ? void 0 !== PV.root && KX(this, PV.root, XV) : PV.change(XV), void 0 !== VV[TV] && VV[TV].setParent(this, PV.root, XV), XV
      }
      at(VV) {
        const XV = Array.from(this.$items.keys())[VV];
        return this.$items.get(XV)
      }
      entries() {
        return this.$items.entries()
      }
      delete(VV) {
        const XV = this.$items.entries();
        let PV, tV;
        for (;
          (tV = XV.next()) && !tV.done;)
          if (VV === tV.value[1]) {
            PV = tV.value[0];
            break
          } if (void 0 === PV) return !1;
        const pV = this[TV];
        if (pV.isStreamCollection) {
          const VV = pV.root,
            XV = this.$items.get(PV);
          return void 0 !== VV && rX(this, VV, this[SV], PV), void 0 !== XV?.[TV] && VV?.remove(XV[TV]), this.deletedItems[PV] = XV, this.$items.delete(PV)
        }
        return this.deletedItems[PV] = pV.delete(PV), this.$items.delete(PV)
      }
      clear() {
        const VV = this[TV];
        VV.discard(), VV.forEachChild(((XV, PV) => {
          VV.root?.remove(XV)
        })), this.$items.clear(), VV.operation(pV.CLEAR)
      } [sV]() {
        const VV = this[TV];
        if (VV.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((VV => VV?.[sV]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, VV.recycle(), this[SV] = void 0
      }
      has(VV) {
        return Array.from(this.$items.values()).some((XV => XV === VV))
      }
      forEach(VV) {
        this.$items.forEach(((XV, PV, tV) => VV(XV, PV, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[TV].pause()
      }
      resumeTracking() {
        this[TV].resume()
      }
      untracked(VV) {
        return this[TV].untracked(VV)
      }
      get isTrackingPaused() {
        return this[TV].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(VV, XV) {}
      getIndex(VV) {
        return VV
      } [bV](VV) {
        return this.$items.get(VV)
      } [kV](VV) {
        this.$items.delete(VV)
      } [LV](VV, XV, PV) {
        let tV = null;
        if (this.$items.forEach(((pV, fV) => {
            VV.has(fV) ? PV(pV) : ((tV ??= []).push(fV), XV(pV, fV))
          })), null !== tV)
          for (let pV = 0; pV < tV.length; pV++) this[kV](tV[pV])
      } [eV]() {
        for (const VV in this.deletedItems) delete this.deletedItems[VV]
      }
      _dropView(VV) {
        iX(this, VV)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const VV = [];
        return this.forEach(((XV, PV) => {
          VV.push("function" === typeof XV.toJSON ? XV.toJSON() : XV)
        })), VV
      }
      clone(VV) {
        let XV;
        return VV ? XV = Object.assign(new ft, this) : (XV = new ft, this.forEach((VV => {
          VV[TV] ? XV.add(VV.clone()) : XV.add(VV)
        }))), XV
      }
    }
    CX("collection", {
      constructor: ft
    });
    class It {
      [TV];
      [SV];
      [wV];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(VV) {
        (this._stream ??= OX()).maxPerTick = VV
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(VV) {
        (this._stream ??= OX()).priority = VV
      }
      static[jV] = vP;
      static[ZV] = yP;
      static COLLECTION_KIND = JP;
      static[cV](VV, XV, PV) {
        return !PV || "string" === typeof VV[wV] || PV.isVisible((VV[bV](XV) ?? VV.deletedItems[XV])[TV])
      }
      static is(VV) {
        return void 0 !== VV.set
      }
      constructor(VV) {
        Object.defineProperty(this, TV, {
          value: new WP(this),
          enumerable: !1,
          writable: !0
        }), this[wV] = void 0, VV && VV.forEach((VV => this.add(VV)))
      }
      static initializeForDecoder() {
        const VV = Object.create(It.prototype);
        return VV.$items = new Map, VV.deletedItems = {}, VV.$refId = 0, VV[wV] = void 0, aP(VV), VV
      }
      add(VV) {
        if (this.has(VV)) return !1;
        const XV = this.$refId++,
          PV = this[TV];
        return this.$items.set(XV, VV), PV.isStreamCollection ? void 0 !== PV.root && KX(this, PV.root, XV) : PV.change(XV, pV.ADD), void 0 !== VV[TV] && VV[TV].setParent(this, PV.root, XV), XV
      }
      entries() {
        return this.$items.entries()
      }
      delete(VV) {
        const XV = this.$items.entries();
        let PV, tV;
        for (;
          (tV = XV.next()) && !tV.done;)
          if (VV === tV.value[1]) {
            PV = tV.value[0];
            break
          } if (void 0 === PV) return !1;
        const pV = this[TV];
        if (pV.isStreamCollection) {
          const VV = pV.root,
            XV = this.$items.get(PV);
          return void 0 !== VV && rX(this, VV, this[SV], PV), void 0 !== XV?.[TV] && VV?.remove(XV[TV]), this.deletedItems[PV] = XV, this.$items.delete(PV)
        }
        return this.deletedItems[PV] = pV.delete(PV), this.$items.delete(PV)
      }
      clear() {
        const VV = this[TV];
        VV.discard(), this.$items.clear(), VV.operation(pV.CLEAR)
      } [sV]() {
        const VV = this[TV];
        if (VV.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((VV => VV?.[sV]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, VV.recycle(), this[SV] = void 0
      }
      has(VV) {
        const XV = this.$items.values();
        let PV, tV = !1;
        for (;
          (PV = XV.next()) && !PV.done;)
          if (VV === PV.value) {
            tV = !0;
            break
          } return tV
      }
      forEach(VV) {
        this.$items.forEach(((XV, PV, tV) => VV(XV, PV, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[TV].pause()
      }
      resumeTracking() {
        this[TV].resume()
      }
      untracked(VV) {
        return this[TV].untracked(VV)
      }
      get isTrackingPaused() {
        return this[TV].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(VV, XV) {}
      getIndex(VV) {
        return VV
      } [bV](VV) {
        return this.$items.get(VV)
      } [kV](VV) {
        this.$items.delete(VV)
      } [LV](VV, XV, PV) {
        let tV = null;
        if (this.$items.forEach(((pV, fV) => {
            VV.has(fV) ? PV(pV) : ((tV ??= []).push(fV), XV(pV, fV))
          })), null !== tV)
          for (let pV = 0; pV < tV.length; pV++) this[kV](tV[pV])
      } [eV]() {
        for (const VV in this.deletedItems) delete this.deletedItems[VV]
      }
      _dropView(VV) {
        iX(this, VV)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const VV = [];
        return this.forEach(((XV, PV) => {
          VV.push("function" === typeof XV.toJSON ? XV.toJSON() : XV)
        })), VV
      }
      clone(VV) {
        let XV;
        return VV ? XV = Object.assign(new It, this) : (XV = new It, this.forEach((VV => {
          VV[TV] ? XV.add(VV.clone()) : XV.add(VV)
        }))), XV
      }
    }
    CX("set", {
      constructor: It
    });
    class St {
      [TV];
      [SV];
      [wV];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(VV) {
        (this._stream ??= OX()).maxPerTick = VV
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(VV) {
        (this._stream ??= OX()).priority = VV
      }
      static $isStream = !0;
      static[jV] = vP;
      static[ZV] = yP;
      static COLLECTION_KIND = RP;
      static[cV](VV, XV, PV) {
        if (!PV) return !0;
        const tV = VV[bV](XV);
        return void 0 !== tV && PV.isVisible(tV[TV])
      }
      static is(VV) {
        return VV && void 0 !== VV.stream
      }
      constructor() {
        Object.defineProperty(this, TV, {
          value: new WP(this),
          enumerable: !1,
          writable: !0
        }), this[wV] = void 0
      }
      static initializeForDecoder() {
        const VV = Object.create(St.prototype);
        return VV.$items = new Map, VV.$nextPosition = 0, VV._itemIndex = new Map, VV[wV] = void 0, aP(VV), VV
      }
      add(VV) {
        if (this._itemIndex.has(VV)) return -1;
        const XV = this.$nextPosition++;
        this.$items.set(XV, VV), this._itemIndex.set(VV, XV);
        const PV = this[TV].root;
        return void 0 !== VV[TV] && VV[TV].setParent(this, PV, XV), void 0 !== PV && KX(this, PV, XV), XV
      }
      remove(VV) {
        const XV = this._itemIndex.get(VV);
        if (void 0 === XV) return !1;
        this._itemIndex.delete(VV), this.$items.delete(XV);
        const PV = this[TV].root;
        return void 0 !== PV && (rX(this, PV, this[SV], XV), void 0 !== VV[TV] && PV.remove(VV[TV])), !0
      }
      has(VV) {
        return this._itemIndex.has(VV)
      }
      clear() {
        const VV = this[TV].root;
        if (void 0 !== VV) {
          ! function(VV, XV, PV) {
            const tV = VV._stream;
            if (void 0 !== tV) {
              tV.broadcastPending.clear();
              for (const VV of tV.sentBroadcast) tV.broadcastDeletes.add(VV);
              tV.sentBroadcast.clear(), XV.forEachActiveView((VV => {
                tV.pendingByView.get(VV.id)?.clear();
                const XV = tV.sentByView.get(VV.id);
                if (void 0 !== XV && XV.size > 0) {
                  let tV = VV.changes.get(PV);
                  void 0 === tV && (tV = new Map, VV.changes.set(PV, tV));
                  for (const VV of XV) tV.set(VV, pV.DELETE);
                  XV.clear()
                }
              }))
            }
          }(this, VV, this[SV]);
          for (const XV of this.$items.values()) void 0 !== XV[TV] && VV.remove(XV[TV])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(VV) {
        for (const [XV, PV] of this.$items) VV(PV, XV, this)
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
      setIndex(VV, XV) {}
      getIndex(VV) {
        return VV
      } [bV](VV) {
        return this.$items.get(VV)
      } [kV](VV) {
        const XV = this.$items.get(VV);
        void 0 !== XV && (this._itemIndex.delete(XV), this.$items.delete(VV))
      } [LV]() {} [eV]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const VV = [];
        return this.forEach((XV => {
          VV.push("function" === typeof XV?.toJSON ? XV.toJSON() : XV)
        })), VV
      }
      clone(VV) {
        if (VV) {
          return Object.assign(new St, this)
        }
        const XV = new St;
        return XV.maxPerTick = this.maxPerTick, this.forEach((VV => {
          XV.add("function" === typeof VV?.clone ? VV.clone() : VV)
        })), XV
      }
      _dropView(VV) {
        iX(this, VV)
      }
      _unregister() {}
    }
    CX("stream", {
      constructor: St
    });
    class gt {
      [CV] = !0;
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
      constructor(VV) {
        this._type = VV
      }
      default (VV) {
        return this._default = VV, this._hasDefault = !0, this
      }
      view(VV) {
        return this._view = VV ?? -1, this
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
        const VV = this._type;
        if (VV && "object" === typeof VV && void 0 !== VV.array) throw new Error(EX);
        return this._stream = !0, this
      }
      priority(VV) {
        return this._streamPriority = VV, this
      }
      deprecated() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = VV, this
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

    function jt(VV) {
      return null != VV && !0 === VV[CV]
    }

    function Zt(VV) {
      return () => new gt(VV)
    }

    function ct(VV) {
      if (jt(VV)) {
        const XV = VV._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof XV?`use the type name instead: t.array("${XV}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return VV
    }

    function bt(VV) {
      return new gt({
        quantized: uX(VV)
      })
    }
    const kt = Object.freeze({
        string: Zt("string"),
        number: Zt("number"),
        boolean: Zt("boolean"),
        int8: Zt("int8"),
        uint8: Zt("uint8"),
        int16: Zt("int16"),
        uint16: Zt("uint16"),
        int32: Zt("int32"),
        uint32: Zt("uint32"),
        int64: Zt("int64"),
        uint64: Zt("uint64"),
        float32: Zt("float32"),
        float64: Zt("float64"),
        bigint64: Zt("bigint64"),
        biguint64: Zt("biguint64"),
        ref: VV => new gt(VV),
        array: VV => new gt({
          array: ct(VV)
        }),
        map: VV => new gt({
          map: ct(VV)
        }),
        set: VV => new gt({
          set: ct(VV)
        }),
        collection: VV => new gt({
          collection: ct(VV)
        }),
        stream: VV => {
          const XV = new gt({
            stream: ct(VV)
          });
          return XV._stream = !0, XV
        },
        quantized: bt,
        angle: VV => bt({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: VV?.bits ?? 16
        })
      }),
      Lt = -1;

    function Tt(VV) {
      return oX.register(VV), VV
    }

    function wt() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lt;
      return function(XV, PV) {
        const tV = MX.initialize(XV.constructor);
        MX.setTag(tV, PV, VV)
      }
    }

    function nt(VV, XV) {
      const PV = MX.initialize(VV.constructor);
      MX.setUnreliable(PV, XV)
    }

    function et(VV, XV) {
      const PV = MX.initialize(VV.constructor);
      MX.setPatchOnly(PV, XV)
    }

    function st(VV, XV) {
      const PV = MX.initialize(VV.constructor);
      MX.setFullStateOnly(PV, XV)
    }

    function Yt(VV, XV) {
      return function(PV, tV) {
        const pV = PV.constructor;
        if (!VV) throw new Error(`${pV.name}: @type() reference provided for "${tV}" is undefined. Make sure you don't have any circular dependencies.`);
        VV = qX(VV, `${pV.name}.${tV}`), oX.register(pV);
        const fV = Object.getPrototypeOf(pV)[Symbol.metadata],
          IV = MX.initialize(pV);
        let SV = IV[tV];
        if (void 0 !== IV[SV]) {
          if (IV[SV].deprecated) return;
          if (void 0 !== IV[SV].type) {
            const VV = new Error(`@colyseus/schema: Duplicate '${tV}' definition on '${pV.name}'.\nCheck @type() annotation`);
            throw new Error(`${VV.message} ${VV.stack.split("\n")[4].trim()}`)
          }
        } else SV = IV[FV] ?? (fV && fV[FV]) ?? -1, SV++;
        if (XV && XV.manual) MX.addField(IV, SV, tV, VV, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: XV,
            childType: PV
          } = hX(VV);
          MX.addField(IV, SV, tV, VV, Ct(tV, SV, PV, XV))
        }
        IV[lV][tV] && Object.defineProperty(PV, tV, IV[lV][tV]), ("string" === typeof VV || vX(VV)) && (IV[OV] || Object.defineProperty(IV, OV, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), IV[OV][SV] = "string" === typeof VV ? XX[VV] : QX(VV.quantized))
      }
    }
    const Ut = {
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

    function Ct(VV, XV, PV, tV) {
      let fV;
      return fV = tV ? function(VV, XV, PV, tV) {
        const fV = tV.constructor === Pt,
          IV = tV.constructor === pt;
        return function(VV) {
          const tV = this[UV],
            SV = tV[XV];
          if (VV !== SV) {
            if (void 0 !== VV && null !== VV) {
              if (!fV || VV instanceof Pt)
                if (!IV || VV instanceof pt) VV[wV] = PV;
                else {
                  const XV = new pt;
                  if (XV[wV] = PV, VV instanceof Map) VV.forEach(((VV, PV) => XV.set(PV, VV)));
                  else
                    for (const PV in VV) XV.set(PV, VV[PV]);
                  VV = XV
                }
              else {
                const XV = new Pt;
                XV[wV] = PV, XV.push(...VV), VV = XV
              }
              const tV = this[TV],
                jV = this.constructor;
              void 0 !== SV && null !== SV && SV[TV] ? (tV.root?.remove(SV[TV]), jV[gV](tV, XV, pV.DELETE_AND_ADD)) : jV[gV](tV, XV, pV.ADD), VV[TV]?.setParent(this, tV.root, XV)
            } else void 0 !== SV && null !== SV && this[TV].delete(XV);
            tV[XV] = VV
          }
        }
      }(0, XV, PV, tV) : "string" === typeof PV ? function(VV, XV, PV) {
        const tV = Ut[PV],
          fV = "string" === PV,
          IV = "boolean" === PV;
        return function(PV) {
          const SV = this[UV],
            jV = SV[XV];
          if (PV !== jV) {
            if (void 0 !== PV && null !== PV) {
              if (!IV && void 0 !== tV && typeof PV !== tV && (!fV || null !== PV)) {
                const XV = PV && PV.constructor ? ` (${PV.constructor.name})` : "";
                throw new HP(`a '${tV}' was expected, but '${JSON.stringify(PV)}'${XV} was provided in ${this.constructor.name}#${VV}`)
              }
              this.constructor[gV](this[TV], XV, pV.ADD)
            } else void 0 !== jV && null !== jV && this[TV].delete(XV);
            SV[XV] = PV
          }
        }
      }(VV, XV, PV) : vX(PV) ? function(VV, XV, PV) {
        return function(tV) {
          const fV = this[UV],
            IV = fV[XV];
          if (void 0 !== tV && null !== tV) {
            if ("number" !== typeof tV) throw new HP(`a 'number' was expected, but '${JSON.stringify(tV)}' was provided in ${this.constructor.name}#${VV}`);
            if ((tV = BX(PV, DX(PV, tV))) === IV) return;
            this.constructor[gV](this[TV], XV, pV.ADD)
          } else {
            if (tV === IV) return;
            void 0 !== IV && null !== IV && this[TV].delete(XV)
          }
          fV[XV] = tV
        }
      }(VV, XV, PV.quantized) : function(VV, XV, PV) {
        return function(tV) {
          const fV = this[UV],
            IV = fV[XV];
          if (tV !== IV) {
            if (void 0 !== tV && null !== tV) {
              mP(tV, PV, this, VV);
              const fV = this[TV],
                SV = this.constructor;
              void 0 !== IV && null !== IV && IV[TV] ? (fV.root?.remove(IV[TV]), SV[gV](fV, XV, pV.DELETE_AND_ADD)) : SV[gV](fV, XV, pV.ADD), tV[TV]?.setParent(this, fV.root, XV)
            } else void 0 !== IV && null !== IV && this[TV].delete(XV);
            fV[XV] = tV
          }
        }
      }(VV, XV, PV), {
        get: function() {
          return this[UV][XV]
        },
        set: fV,
        enumerable: !0,
        configurable: !0
      }
    }

    function lt() {
      let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(XV, PV) {
        const tV = MX.initialize(XV.constructor);
        MX.setDeprecated(tV, PV), VV && (tV[lV] ??= {}, tV[lV][PV] = {
          get: function() {
            throw new Error(`${PV} is deprecated.`)
          },
          set: function(VV) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(XV, PV, tV[lV][PV]))
      }
    }
    let Et = !1;

    function Ot(VV, XV, PV) {
      Et || (Et = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let tV in XV) Yt(XV[tV], PV)(VV.prototype, tV);
      return VV
    }

    function Ft(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rt;
      if (null == VV || "object" !== typeof VV) throw new Error(`schema(): first argument must be a fields object (got ${typeof VV}).`);
      const tV = {},
        pV = {},
        fV = {},
        IV = {},
        SV = (VV, XV) => {
          if (XV.hasDefault)((VV, XV) => {
            "function" === typeof XV ? IV[VV] = XV : XV && "function" === typeof XV.clone ? IV[VV] = () => XV.clone() : fV[VV] = XV
          })(VV, XV.default);
          else if (!XV.optional) {
            const PV = function(VV) {
              if (VV && "object" === typeof VV) {
                if (void 0 !== VV.array) return () => new Pt;
                if (void 0 !== VV.map) return () => new pt;
                if (void 0 !== VV.set) return () => new It;
                if (void 0 !== VV.collection) return () => new ft;
                if (void 0 !== VV.stream) return () => new St
              } else if ("function" === typeof VV && rt.is(VV) && (!VV.prototype.initialize || 0 === VV.prototype.initialize.length)) return () => new VV
            }(XV.type);
            PV && (IV[VV] = PV)
          }
        },
        gV = {},
        jV = [],
        ZV = [],
        cV = {},
        bV = [],
        kV = [],
        LV = {},
        TV = [];
      for (const UV in VV) {
        const PV = VV[UV],
          fV = `schema(${XV?`'${XV}'`:""}): field '${UV}'`;
        if (jt(PV)) {
          const VV = PV.toDefinition();
          if (VV.noSync) {
            if (void 0 !== VV.view || VV.unreliable || VV.patchOnly || VV.fullStateOnly || VV.stream) throw new Error(`${fV} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            SV(UV, VV);
            continue
          }
          if (VV.patchOnly && VV.fullStateOnly) throw new Error(`${fV} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const XV = qX(VV.type, fV);
          if ("function" === typeof XV && !rt.is(XV)) throw new Error(`${fV} is a synced ref to non-Schema class '${XV.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          tV[UV] = XV, void 0 !== VV.view && (gV[UV] = VV.view), VV.unreliable && jV.push(UV), VV.patchOnly && ZV.push(UV), VV.deprecated && (cV[UV] = VV.deprecatedThrows), VV.fullStateOnly && bV.push(UV), VV.stream && kV.push(UV), void 0 !== VV.streamPriority && (LV[UV] = VV.streamPriority), VV.optional && TV.push(UV), SV(UV, VV)
        } else {
          if ("function" !== typeof PV) throw new Error(`${fV} must be a t.* builder, Schema subclass, or method (got ${typeof PV}).`);
          rt.is(PV) ? (tV[UV] = PV, PV.prototype.initialize && 0 !== PV.prototype.initialize.length || (IV[UV] = () => new PV)) : pV[UV] = PV
        }
      }
      const wV = VV => {
          for (const XV in fV) VV[XV] = fV[XV];
          for (const XV in IV) VV[XV] = IV[XV]()
        },
        nV = () => {
          const VV = {};
          return wV(VV), VV
        },
        eV = "function" === typeof pV.initialize,
        sV = pV.initialize ?? PV._initialize,
        YV = class extends PV {
          constructor() {
            for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
            const pV = XV[0];
            void 0 === pV ? (super(), wV(this)) : super(Object.assign(nV(), eV ? (VV => {
              const XV = Object.keys(tV),
                PV = {};
              for (const tV in VV) XV.includes(tV) || (PV[tV] = VV[tV]);
              return PV
            })(pV) : pV)), sV && new.target === YV && sV.apply(this, XV)
          }
        };
      XV && Object.defineProperty(YV, "name", {
        value: XV
      }), MX.setFields(YV, tV), YV._getDefaultValues = nV, YV._initialize = sV, Object.assign(YV.prototype, pV);
      for (const UV in gV) wt(gV[UV])(YV.prototype, UV);
      for (const UV of jV) nt(YV.prototype, UV);
      for (const UV of ZV) et(YV.prototype, UV);
      for (const UV in cV) lt(cV[UV])(YV.prototype, UV);
      if (bV.length > 0 || kV.length > 0) {
        const VV = YV[Symbol.metadata];
        for (const XV of bV) MX.setFullStateOnly(VV, XV);
        for (const XV of kV) MX.setStream(VV, XV);
        for (const XV in LV) MX.setStreamPriority(VV, XV, LV[XV])
      }
      if (TV.length > 0) {
        const VV = YV[Symbol.metadata];
        for (const XV of TV) VV[VV[XV]].optional = !0
      }
      return YV.extend = (VV, XV) => Ft(VV, XV, YV), YV
    }

    function Kt(VV) {
      const XV = VV[TV].root,
        PV = {
          ops: {},
          refs: []
        };
      let tV = XV.changes.next;
      for (; tV;) {
        const VV = tV.changeTree;
        void 0 !== VV ? (PV.refs.push(`refId#${VV.ref[SV]}`), VV.forEach(((VV, XV) => {
          if (VV < 0 || !XV) return;
          const tV = pV[XV];
          PV.ops[tV] || (PV.ops[tV] = 0), PV.ops[tV]++
        })), tV = tV.next) : tV = tV.next
      }
      return PV
    }
    class rt {
      static[jV] = zP;
      static[ZV] = AP;
      [SV];
      [UV];
      static initialize(VV) {
        Object.defineProperty(VV, TV, {
          value: new WP(VV),
          enumerable: !1,
          writable: !0
        }), VV[UV] = []
      }
      static initializeForDecoder() {
        const VV = Object.create(this.prototype);
        return aP(VV), VV[UV] = [], VV
      }
      static reset(VV) {
        const XV = VV?.[TV];
        if (void 0 === XV || "function" !== typeof XV.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== XV.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${VV.constructor.name}) with multiple parents.`);
        VV[sV]()
      } [sV]() {
        const VV = this.constructor[Symbol.metadata],
          XV = VV?.[KV] ?? [],
          PV = this[UV];
        for (let tV = 0; tV < XV.length; tV++) {
          const VV = PV[XV[tV]];
          VV?.[sV]?.()
        }
        this[TV].recycle(), this[SV] = void 0
      }
      static is(VV) {
        const XV = VV[Symbol.metadata];
        return "object" === typeof XV && null !== XV
      }
      static isSchema(VV) {
        return "function" === typeof VV?.assign
      }
      static[gV](VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pV.ADD;
        VV.change(XV, PV)
      }
      static[cV](VV, XV, PV) {
        const tV = VV.constructor[Symbol.metadata],
          pV = tV[XV]?.tag;
        return void 0 === PV ? void 0 === pV : void 0 === pV || (pV === Lt ? PV.isChangeTreeVisible(VV[TV]) : PV.hasTagOnTree(VV[TV], pV))
      }
      constructor(VV) {
        rt.initialize(this), VV && rt.assignProps(this, VV)
      }
      assign(VV) {
        return rt.assignProps(this, VV), this
      }
      static assignProps(VV, XV) {
        const PV = VV.constructor[Symbol.metadata];
        if (PV && void 0 !== PV[FV])
          for (let pV = 0; pV <= PV[FV]; pV++) {
            const tV = PV[pV];
            if (!tV) continue;
            const fV = XV[tV.name];
            void 0 !== fV && (VV[tV.name] = fV)
          }
        const tV = Object.keys(XV);
        for (let pV = 0; pV < tV.length; pV++) {
          const fV = tV[pV];
          PV && void 0 !== PV[fV] || (VV[fV] = XV[fV])
        }
      }
      restore(VV) {
        const XV = this.constructor[Symbol.metadata];
        for (const PV in XV) {
          const tV = XV[PV],
            pV = tV.name,
            fV = tV.type,
            IV = VV[pV];
          if (void 0 !== IV && null !== IV)
            if ("string" === typeof fV) this[pV] = IV;
            else if (rt.is(fV)) {
            const VV = new fV;
            VV.restore(IV), this[pV] = VV
          } else if ("object" === typeof fV) {
            const VV = Object.keys(fV)[0],
              XV = fV[VV];
            if ("map" === VV) {
              const VV = this[pV];
              for (const PV in IV)
                if (rt.is(XV)) {
                  const tV = new XV;
                  tV.restore(IV[PV]), VV.set(PV, tV)
                } else VV.set(PV, IV[PV])
            } else if ("array" === VV) {
              const VV = this[pV];
              for (let PV = 0; PV < IV.length; PV++)
                if (rt.is(XV)) {
                  const tV = new XV;
                  tV.restore(IV[PV]), VV.push(tV)
                } else VV.push(IV[PV])
            }
          }
        }
        return this
      }
      setDirty(VV, XV) {
        const PV = this.constructor[Symbol.metadata];
        this[TV].change(PV[PV[VV]].index, XV)
      }
      pauseTracking() {
        this[TV].pause()
      }
      resumeTracking() {
        this[TV].resume()
      }
      untracked(VV) {
        return this[TV].untracked(VV)
      }
      get isTrackingPaused() {
        return this[TV].paused
      }
      clone() {
        const VV = Object.create(this.constructor.prototype);
        rt.initialize(VV);
        const XV = this.constructor[Symbol.metadata];
        for (const PV in XV) {
          const tV = XV[PV].name;
          "object" === typeof this[tV] && "function" === typeof this[tV]?.clone ? VV[tV] = this[tV].clone() : VV[tV] = this[tV]
        }
        return VV
      }
      toJSON() {
        const VV = {},
          XV = this.constructor[Symbol.metadata];
        for (const PV in XV) {
          const tV = XV[PV],
            pV = tV.name;
          tV.deprecated || null === this[pV] || "undefined" === typeof this[pV] || (VV[pV] = "function" === typeof this[pV].toJSON ? this[pV].toJSON() : this[pV])
        }
        return VV
      }
      discardAllChanges() {
        this[TV].discardAll()
      } [bV](VV) {
        return this[this.constructor[Symbol.metadata][VV].name]
      } [kV](VV) {
        this[this.constructor[Symbol.metadata][VV].name] = void 0
      }
      static debugRefIds(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tV = arguments.length > 3 ? arguments[3] : void 0,
          pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const fV = XV ? ` - ${JSON.stringify(VV.toJSON())}` : "",
          IV = VV[TV],
          gV = VV[SV],
          jV = tV ? tV.root.refCount[gV] : IV.refCount,
          ZV = jV > 1 ? ` [\xd7${jV}]` : "";
        let cV = `${function(VV){return new Array(VV).fill(0).map(((XV,PV)=>PV===VV-1?"\u2514\u2500 ":"   ")).join("")}(PV)}${pV}${VV.constructor.name} (refId: ${gV})${ZV}${fV}\n`;
        return IV.forEachChild(((pV, fV) => {
          let IV = fV;
          "number" === typeof fV && VV.$indexes && (IV = VV.$indexes.get(fV) ?? fV);
          const SV = void 0 !== VV.forEach && void 0 !== IV ? `["${IV}"]: ` : "";
          cV += this.debugRefIds(pV.ref, XV, PV + 1, tV, SV)
        })), cV
      }
      static debugRefIdEncodingOrder(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const PV = [],
          tV = VV[TV];
        if ("changes" === XV) {
          let VV = tV.root.changes?.next;
          for (; VV;) VV.changeTree && PV.push(VV.changeTree.ref[SV]), VV = VV.next;
          return PV
        }
        const pV = "allFilteredChanges" === XV,
          fV = new Set,
          IV = VV => {
            fV.has(VV) || (fV.add(VV), VV.isFiltered === pV && PV.push(VV.ref[SV]), VV.forEachChild(((VV, XV) => IV(VV))))
          };
        return IV(tV), PV
      }
      static debugRefIdsFromDecoder(VV) {
        return this.debugRefIds(VV.state, !1, 0, VV)
      }
      static debugChanges(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const PV = VV[TV],
          tV = XV ? "allChanges" : "changes";
        let fV = `${VV.constructor.name} (${VV[SV]}) -> .${tV}:\n`;
        return XV ? PV.forEachLive((VV => {
          fV += `- [${VV}]: ADD (${JSON.stringify(PV.getValue(Number(VV),!0))})\n`
        })) : PV.forEach(((VV, XV) => {
          VV < 0 || !XV || (fV += `- [${VV}]: ${pV[XV]} (${JSON.stringify(PV.getValue(Number(VV),!1))})\n`)
        })), fV
      }
    }
    fV(rt);
    const Wt = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class dt {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const VV = {};
        for (const XV in this.changeTrees) VV[XV] = this.changeTrees[XV].refCount;
        return VV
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
      enqueueFilterRefresh(VV) {
        this.types.hasFilters && (VV.flags & KP || (VV.flags |= KP, this.pendingFilterRefresh.push(VV)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(VV) {
        this._freeViewIds.push(VV)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(VV) {
        this.activeViews.set(VV.id, new WeakRef(VV))
      }
      unregisterView(VV) {
        this.activeViews.delete(VV.id);
        const XV = VV.id;
        for (const PV of this.streamTrees) PV._dropView(XV)
      }
      forEachActiveView(VV) {
        for (const [XV, PV] of this.activeViews) {
          const tV = PV.deref();
          if (void 0 !== tV) VV(tV);
          else {
            this.activeViews.delete(XV);
            for (const VV of this.streamTrees) VV._dropView(XV)
          }
        }
      }
      registerStream(VV) {
        this.streamTrees.add(VV)
      }
      unregisterStream(VV) {
        this.streamTrees.delete(VV)
      }
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = VV, this.nextUniqueId = XV
      }
      add(VV) {
        const XV = VV.ref;
        void 0 === XV[SV] && (Wt.value = this.nextUniqueId++, Object.defineProperty(XV, SV, Wt));
        const PV = XV[SV],
          tV = void 0 === this.changeTrees[PV];
        tV && (this.changeTrees[PV] = VV), VV.needsRestage && (VV.needsRestage = !1, VV.forEachLiveWithCtx(VV, PP));
        const pV = tV ? 0 : VV.refCount;
        return VV.refCount = pV + 1, pV > 0 && this.enqueueFilterRefresh(VV), tV
      }
      remove(VV) {
        const XV = VV.refCount - 1;
        if (XV <= 0) {
          if (VV.root = void 0, delete this.changeTrees[VV.ref[SV]], VV.isStreamCollection) {
            const XV = VV.ref;
            XV._unregister?.(), this.unregisterStream(XV)
          }
          this.removeFromQueue(VV), this.removeFromUnreliableQueue(VV), VV.refCount = 0, VV.needsRestage = !0, VV.forEachChild(((XV, PV) => {
            XV.removeParent(VV.ref) && (void 0 === XV.parentRef || XV.refCount > 0 ? this.remove(XV) : this.moveNextToParent(XV))
          }))
        } else VV.refCount = XV, this.enqueueFilterRefresh(VV), this.recursivelyMoveNextToParent(VV);
        return XV
      }
      recursivelyMoveNextToParent(VV) {
        this.moveNextToParent(VV), VV.forEachChild(((VV, XV) => this.recursivelyMoveNextToParent(VV)))
      }
      moveNextToParent(VV) {
        VV.changesNode && this._moveNextToParentInList(this.changes, VV, VV.changesNode, "changesNode"), VV.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, VV, VV.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(VV, XV, PV, tV) {
        const pV = XV.parent;
        if (!pV || !pV[TV]) return;
        const fV = pV[TV][tV];
        fV && fV !== PV && (PV.position > fV.position || (PV.prev ? PV.prev.next = PV.next : VV.next = PV.next, PV.next ? PV.next.prev = PV.prev : VV.tail = PV.prev, PV.prev = VV.tail, PV.next = void 0, VV.tail.next = PV, VV.tail = PV, PV.position = VV.nextPosition++))
      }
      enqueueChangeTree(VV) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV.changesNode) || (VV.changesNode = this._appendToList(this.changes, VV))
      }
      enqueueUnreliable(VV) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV.unreliableChangesNode) || (VV.unreliableChangesNode = this._appendToList(this.unreliableChanges, VV))
      }
      _appendToList(VV, XV) {
        const PV = this._nodePool;
        let tV;
        return PV.length > 0 ? (tV = PV.pop(), tV.changeTree = XV, tV.next = void 0, tV.prev = void 0) : tV = {
          changeTree: XV,
          next: void 0,
          prev: void 0,
          position: 0
        }, VV.next ? (tV.prev = VV.tail, VV.tail.next = tV, VV.tail = tV) : (VV.nextPosition = 0, VV.next = tV, VV.tail = tV), tV.position = VV.nextPosition++, tV
      }
      releaseNode(VV) {
        VV.changeTree = void 0, VV.prev = void 0, VV.next = void 0, this._nodePool.push(VV)
      }
      removeFromQueue(VV) {
        return this._removeNode(this.changes, VV, VV.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(VV) {
        return this._removeNode(this.unreliableChanges, VV, VV.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(VV, XV, PV, tV) {
        return !(!PV || PV.changeTree !== XV) && (PV.prev ? PV.prev.next = PV.next : VV.next = PV.next, PV.next ? PV.next.prev = PV.prev : VV.tail = PV.prev, XV[tV] = void 0, this.releaseNode(PV), !0)
      }
    }

    function it(VV, XV) {
      if (-1 === XV || XV >= VV.length) return !1;
      const PV = VV.length - 1;
      for (let tV = XV; tV < PV; tV++) VV[tV] = VV[tV + 1];
      return VV.length = PV, !0
    }

    function zt(VV, XV, PV) {
      const tV = ~PV,
        pV = VV.changeTrees;
      for (const fV in pV) {
        const VV = pV[fV],
          PV = VV.visibleViews;
        void 0 !== PV && XV < PV.length && (PV[XV] &= tV);
        const IV = VV.subscribedViews;
        void 0 !== IV && XV < IV.length && (IV[XV] &= tV);
        const SV = VV.tagViews;
        void 0 !== SV && SV.forEach((VV => {
          XV < VV.length && (VV[XV] &= tV)
        }))
      }
    }
    const ut = new FinalizationRegistry((VV => {
      let {
        root: XV,
        id: PV,
        slot: tV,
        bit: pV
      } = VV;
      zt(XV, tV, pV), XV.activeViews.delete(PV);
      for (const fV of XV.streamTrees) fV._dropView(PV);
      XV.releaseViewId(PV)
    }));

    function vt(VV) {
      if (void 0 === VV) return "undefined";
      if (null === VV) return "null";
      const XV = typeof VV;
      return "string" === XV ? JSON.stringify(VV.length > 30 ? `${VV.slice(0,30)}\u2026` : VV) : "object" !== XV && "function" !== XV ? `${XV} ${String(VV)}` : Array.isArray(VV) ? `Array(${VV.length})` : VV.constructor?.name ?? "Object"
    }
    class Dt {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = VV, VV && (this.items = [])
      }
      _bindRoot(VV) {
        void 0 === this._root && (this._root = VV, this.id = VV.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), VV.registerView(this), ut.register(this, {
          root: VV,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), zt(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), ut.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(VV) {
        const XV = VV.visibleViews,
          PV = this._slot;
        return void 0 !== XV && PV < XV.length && 0 !== (XV[PV] & this._bit)
      }
      markVisible(VV) {
        const XV = this._slot;
        let PV = VV.visibleViews;
        for (void 0 === PV && (PV = VV.visibleViews = []); PV.length <= XV;) PV.push(0);
        PV[XV] |= this._bit
      }
      unmarkVisible(VV) {
        const XV = VV.visibleViews;
        if (void 0 === XV) return;
        const PV = this._slot;
        PV < XV.length && (XV[PV] &= ~this._bit)
      }
      isSubscribed(VV) {
        const XV = VV.subscribedViews,
          PV = this._slot;
        return void 0 !== XV && PV < XV.length && 0 !== (XV[PV] & this._bit)
      }
      _setSubscribed(VV) {
        const XV = this._slot;
        let PV = VV.subscribedViews;
        for (void 0 === PV && (PV = VV.subscribedViews = []); PV.length <= XV;) PV.push(0);
        PV[XV] |= this._bit
      }
      _clearSubscribed(VV) {
        const XV = VV.subscribedViews;
        if (void 0 === XV) return;
        const PV = this._slot;
        PV < XV.length && (XV[PV] &= ~this._bit)
      }
      hasTagOnTree(VV, XV) {
        const PV = VV.tagViews;
        if (void 0 === PV) return !1;
        const tV = this._slot,
          pV = this._bit;
        for (let fV = XV; 0 !== fV; fV &= fV - 1) {
          const VV = PV.get(fV & -fV);
          if (void 0 !== VV && tV < VV.length && 0 !== (VV[tV] & pV)) return !0
        }
        return !1
      }
      addTag(VV, XV) {
        if (XV === Lt) return;
        let PV = VV.tagViews;
        void 0 === PV && (PV = VV.tagViews = new Map);
        const tV = this._slot,
          pV = this._bit;
        for (let fV = XV; fV > 0; fV &= fV - 1) {
          const VV = fV & -fV;
          let XV = PV.get(VV);
          for (void 0 === XV && (XV = [], PV.set(VV, XV)); XV.length <= tV;) XV.push(0);
          XV[tV] |= pV
        }
      }
      removeTag(VV, XV) {
        if (XV === Lt) return;
        const PV = VV.tagViews;
        if (void 0 === PV) return;
        const tV = this._slot,
          pV = ~this._bit;
        for (let fV = XV; fV > 0; fV &= fV - 1) {
          const VV = PV.get(fV & -fV);
          void 0 !== VV && tV < VV.length && (VV[tV] &= pV)
        }
      }
      removeAllTagsOnTree(VV) {
        const XV = VV.tagViews;
        if (void 0 === XV) return;
        const PV = this._slot,
          tV = ~this._bit;
        XV.forEach((VV => {
          PV < VV.length && (VV[PV] &= tV)
        }))
      }
      add(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt,
          PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(VV, XV, PV, !1)
      }
      _addImmediate(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt;
        this._add(VV, XV, !0, !0)
      }
      _add(VV, XV, PV, tV) {
        const fV = VV?.[TV];
        if (!fV) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${vt(VV)}`), !1;
        const IV = fV.parent;
        if (!IV && 0 !== VV[SV]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${fV.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== fV.root && this._bindRoot(fV.root);
        const gV = IV?.[TV];
        if (!tV && gV?.isStreamCollection) return aX(IV, this.id, fV.parentIndex), !0;
        const jV = VV.constructor[Symbol.metadata],
          ZV = this.isVisible(fV);
        if (!this.iterable || !PV || ZV && -1 !== this.items.indexOf(VV) || this.items.push(VV), this.markVisible(fV), PV && IV && this.addParentOf(fV, XV), !tV && fV.isStreamCollection) return !0;
        if (XV === Lt && fV.isNew) return this._markSubtreeVisible(fV, XV), !1;
        let cV = this.changes.get(VV[SV]);
        void 0 === cV && (cV = new Map, this.changes.set(VV[SV], cV));
        let bV = !1;
        const kV = fV.encDescriptor.tags;
        if (fV.forEachChild(((VV, PV) => {
            const tV = kV[PV];
            if (void 0 !== tV) {
              if (!(tV === Lt || XV !== Lt && 0 !== (tV & XV))) return
            }
            this.add(VV.ref, XV, !1) && (bV = !0)
          })), XV !== Lt) {
          this.addTag(fV, XV);
          const VV = jV?.[WV];
          if (void 0 !== VV)
            for (let PV = XV; PV > 0; PV &= PV - 1) VV[PV & -PV]?.forEach((VV => {
              fV.getChange(VV) !== pV.DELETE && cV.set(VV, pV.ADD)
            }))
        }
        if ((XV === Lt || !ZV) && (!fV.isNew || bV))
          if (fV.isArray && "string" !== typeof fV.refTarget[wV]) fV.refTarget.items.length > 0 && (cV.set(-1, pV.ADD), bV = !0);
          else {
            const VV = fV.encDescriptor.tags;
            fV.forEachLive((PV => {
              const tV = VV[PV];
              (void 0 === tV || tV === Lt || XV !== Lt && 0 !== (tV & XV)) && (cV.set(PV, pV.ADD), bV = !0)
            }))
          } return bV
      }
      _markSubtreeVisible(VV, XV) {
        const PV = VV.encDescriptor.tags;
        VV.forEachChild(((VV, tV) => {
          const pV = PV[tV];
          if (void 0 !== pV) {
            if (!(pV === Lt || XV !== Lt && 0 !== (pV & XV))) return
          }
          VV.isNew ? (this.markVisible(VV), this._markSubtreeVisible(VV, XV)) : this._add(VV.ref, XV, !1, !1)
        }))
      }
      addParentOf(VV, XV) {
        const PV = VV.parent[TV],
          tV = VV.parentIndex;
        this.isVisible(PV) || this.markVisible(PV);
        const fV = PV.parent?.[TV];
        if (fV && this.addParentOf(PV, XV), PV.hasFilteredFields && PV.getChange(tV) !== pV.DELETE) {
          let fV = this.changes.get(PV.ref[SV]);
          void 0 === fV && (fV = new Map, this.changes.set(PV.ref[SV], fV));
          const IV = PV.encDescriptor.tags[tV];
          void 0 !== IV && IV !== Lt && 0 !== (IV & XV) && this.addTag(PV, XV), fV.set(PV.isArray ? VV : tV, pV.ADD)
        }
      }
      _touchAncestorsOf(VV) {
        let XV = VV.parent?.[TV];
        if (void 0 === XV) return;
        const PV = [];
        for (; void 0 !== XV;) {
          if (XV.hasFilteredFields) {
            const VV = XV.ref[SV];
            if (this.changes.has(VV)) break;
            PV.push(XV)
          }
          XV = XV.parent?.[TV]
        }
        for (let tV = PV.length - 1; tV >= 0; tV--) this.changes.set(PV[tV].ref[SV], new Map)
      }
      remove(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt,
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tV = VV?.[TV];
        if (!tV) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${vt(VV)}`), this;
        const fV = tV.parent?.[TV];
        if (fV?.isStreamCollection) return this.unmarkVisible(tV), this.iterable && !PV && it(this.items, this.items.indexOf(VV)),
          function(VV, XV, PV, tV, fV) {
            const IV = VV._stream;
            if (void 0 === IV) return !1;
            const SV = IV.pendingByView.get(XV);
            if (SV?.has(tV)) return SV.delete(tV), !1;
            const gV = IV.sentByView.get(XV);
            if (gV?.has(tV)) {
              gV.delete(tV);
              let VV = fV.get(PV);
              return void 0 === VV && (VV = new Map, fV.set(PV, VV)), VV.set(tV, pV.DELETE), !0
            }
          }(tV.parent, this.id, tV.parent[SV], tV.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(tV), this;
        if (tV.isStreamCollection) {
          this.unmarkVisible(tV), this.iterable && !PV && it(this.items, this.items.indexOf(VV));
          const XV = tV.ref,
            fV = XV._stream;
          if (void 0 !== fV) {
            fV.pendingByView.get(this.id)?.clear();
            const VV = fV.sentByView.get(this.id);
            if (void 0 !== VV && VV.size > 0) {
              const PV = XV[SV];
              let tV = this.changes.get(PV);
              void 0 === tV && (tV = new Map, this.changes.set(PV, tV));
              for (const XV of VV) tV.set(XV, pV.DELETE);
              VV.clear()
            }
          }
          return this
        }
        this.unmarkVisible(tV), this.iterable && !PV && it(this.items, this.items.indexOf(VV));
        const IV = tV.ref,
          gV = IV.constructor[Symbol.metadata],
          jV = IV[SV];
        this._touchAncestorsOf(tV);
        let ZV = this.changes.get(jV);
        if (void 0 === ZV && (ZV = new Map, this.changes.set(jV, ZV)), XV === Lt) {
          const VV = tV.parent;
          if (VV && !MX.isValidInstance(VV) && tV.isFiltered) {
            const XV = fV.isArray ? tV : tV.parentIndex,
              PV = VV[SV];
            let IV = this.changes.get(PV);
            void 0 === IV ? (IV = new Map, this.changes.set(PV, IV)) : IV.get(XV) === pV.ADD && this._dropPendingEntries(tV), IV.set(XV, pV.DELETE), this._recursiveDeleteVisibleChangeTree(tV)
          } else gV?.[rV]?.forEach((VV => this._removeViewField(tV, ZV, VV)))
        } else {
          const VV = gV?.[WV];
          if (void 0 !== VV)
            for (let PV = XV; PV > 0; PV &= PV - 1) VV[PV & -PV]?.forEach((VV => this._removeViewField(tV, ZV, VV)))
        }
        return void 0 === XV ? this.removeAllTagsOnTree(tV) : this.removeTag(tV, XV), this
      }
      has(VV) {
        return this.isVisible(VV[TV])
      }
      hasTag(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt;
        return this.hasTagOnTree(VV[TV], XV)
      }
      subscribe(VV, XV) {
        const PV = VV?.[TV];
        if (!PV) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${vt(VV)}`), this;
        if (void 0 === this._root && void 0 !== PV.root && this._bindRoot(PV.root), void 0 !== XV)
          if (PV.isStreamCollection) {
            const PV = FX(VV);
            null === XV ? PV.priorityByView?.delete(this.id) : (PV.priorityByView ??= new Map).set(this.id, XV)
          } else {
            const XV = VV?.constructor?.name ?? "collection",
              tV = PV.parent;
            if (void 0 === tV) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${XV} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const VV = tV?.constructor?.[Symbol.metadata]?.[PV.parentIndex]?.name,
                pV = VV ? `${tV.constructor.name}#${VV}` : XV;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${pV} is a ${XV}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(PV)) return this;
        const tV = void 0 !== PV.parent && !this.isVisible(PV);
        if (tV ? (this.addParentOf(PV, Lt), this._add(VV, Lt, !1, !1)) : this.markVisible(PV), this._setSubscribed(PV), PV.isStreamCollection) {
          const XV = VV;
          PV.forEachChild(((VV, PV) => {
            aX(XV, this.id, PV)
          }))
        } else tV || PV.forEachChild((VV => {
          this.markVisible(VV)
        }));
        return this
      }
      unsubscribe(VV) {
        const XV = VV?.[TV];
        if (!XV) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${vt(VV)}`), this;
        if (!this.isSubscribed(XV)) return this;
        this._clearSubscribed(XV);
        const PV = XV.ref[SV];
        if (XV.isStreamCollection) {
          const XV = VV._stream;
          if (void 0 !== XV) {
            XV.pendingByView.get(this.id)?.clear();
            const VV = XV.sentByView.get(this.id);
            if (void 0 !== VV && VV.size > 0) {
              let XV = this.changes.get(PV);
              void 0 === XV && (XV = new Map, this.changes.set(PV, XV));
              for (const PV of VV) XV.set(PV, pV.DELETE);
              VV.clear()
            }
          }
        } else {
          const VV = XV.isArray;
          let tV = this.changes.get(PV);
          XV.forEachChild(((XV, fV) => {
            void 0 === tV && (tV = new Map, this.changes.set(PV, tV)), tV.set(VV ? XV : fV, pV.DELETE), this.unmarkVisible(XV)
          }))
        }
        return this.unmarkVisible(XV), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let VV = 0, XV = this.items.length; VV < XV; VV++) this.remove(this.items[VV], Lt, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(VV) {
        let XV = this.isVisible(VV);
        if (!XV && VV.isVisibilitySharedWithParent)
          if (this.isVisible(VV.parent[TV])) this.markVisible(VV), XV = !0;
          else
            for (let PV = VV.extraParents; void 0 !== PV; PV = PV.next) {
              const tV = PV.ref[TV];
              if (tV.isFiltered && this.isVisible(tV)) {
                this.markVisible(VV), XV = !0;
                break
              }
            }
        return XV
      }
      _recursiveDeleteVisibleChangeTree(VV) {
        VV.forEachChild((VV => {
          this.unmarkVisible(VV), this._recursiveDeleteVisibleChangeTree(VV)
        }))
      }
      _dropPendingEntries(VV) {
        this.changes.delete(VV.ref[SV]), VV.forEachChild((VV => this._dropPendingEntries(VV)))
      }
      _removeViewField(VV, XV, PV) {
        const tV = XV.get(PV) === pV.ADD;
        XV.set(PV, pV.DELETE);
        const fV = VV.ref[VV.encDescriptor.names[PV]],
          IV = fV?.[TV];
        IV && (this.unmarkVisible(IV), this._recursiveDeleteVisibleChangeTree(IV), tV && this._dropPendingEntries(IV))
      }
    }

    function Bt(VV) {
      VV.structSwitchEmitted || (VV.shouldEmitSwitch && (VV.buffer[VV.it.offset++] = 255, XX.number(VV.buffer, VV.ref[SV], VV.it)), VV.structSwitchEmitted = !0)
    }

    function Qt(VV, XV) {
      qt(VV, XV, pV.ADD)
    }

    function ot(VV, XV) {
      if (XV._fullSyncGen === VV.gen) return;
      XV._fullSyncGen = VV.gen;
      if (!VV.hasView || VV.view.isChangeTreeVisible(XV)) {
        const PV = XV.encDescriptor;
        VV.changeTree = XV, VV.ref = XV.ref, VV.encoder = PV.encoder, VV.filter = PV.filter, VV.metadata = PV.metadata, VV.treeIsFiltered = XV.isFiltered, VV.isSchema = PV.isSchema, VV.filterBitmask = PV.filterBitmask, VV.tags = PV.tags, VV.structSwitchEmitted = !1, VV.shouldEmitSwitch = VV.hasView || VV.it.offset > VV.initialOffset || XV !== VV.rootChangeTree, XV.isArray && XV.collDirty.size > 0 && (XV.flags |= 512), pP(XV, VV, Qt)
      }
      nP(XV, VV, ht)
    }

    function ht(VV, XV, PV) {
      ot(VV, XV)
    }

    function qt(VV, XV, PV) {
      if (XV < 0) {
        if (VV.treeIsFiltered !== VV.emitFiltered) return;
        return Bt(VV), void(VV.buffer[VV.it.offset++] = 255 & Math.abs(XV))
      }
      if ((VV.isSchema ? VV.treeIsFiltered || (XV < 32 ? 0 !== (VV.filterBitmask & 1 << XV) : void 0 !== VV.tags[XV]) : VV.treeIsFiltered) !== VV.emitFiltered) return;
      const tV = VV.isEncodeAll ? pV.ADD : PV;
      void 0 !== tV && (void 0 === VV.filter || VV.filter(VV.ref, XV, VV.view)) && (Bt(VV), VV.encoder(VV.self, VV.buffer, VV.changeTree, XV, tV, VV.it, VV.isEncodeAll, VV.hasView, VV.metadata))
    }

    function Gt(VV, XV) {
      const PV = new Uint8Array(VV.length + XV.length);
      return PV.set(VV, 0), PV.set(XV, VV.length), PV
    }
    class Jt {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(Jt.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(VV, XV) {
        this.context = oX.cache(VV.constructor), this.root = XV ?? new dt(this.context), this.setState(VV)
      }
      setState(VV) {
        this.state = VV, this.state[TV].setRoot(this.root)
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
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          XV = arguments.length > 1 ? arguments[1] : void 0,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV.offset;
        return this._encodeChannel(VV, XV, PV, tV, !1)
      }
      encodeUnreliable() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          XV = arguments.length > 1 ? arguments[1] : void 0,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV.offset;
        return this._encodeChannel(VV, XV, PV, tV, !0)
      }
      _encodeChannel(VV, XV, PV, tV, pV) {
        this.root.pendingFilterRefresh.length > 0 && IP(this.root);
        const fV = void 0 !== XV,
          IV = this.state[TV],
          SV = this._encodeCtx;
        SV.self = this, SV.buffer = PV, SV.it = VV, SV.view = XV, SV.isEncodeAll = !1, SV.hasView = fV, SV.emitFiltered = fV;
        let gV = pV ? this.root.unreliableChanges : this.root.changes;
        for (; gV = gV.next;) {
          const PV = gV.changeTree;
          if (fV && !XV.isChangeTreeVisible(PV)) continue;
          const jV = pV ? PV.unreliableRecorder : PV;
          if (!jV || !jV.has()) continue;
          const ZV = PV.encDescriptor;
          SV.changeTree = PV, SV.ref = PV.ref, SV.encoder = ZV.encoder, SV.filter = ZV.filter, SV.metadata = ZV.metadata, SV.treeIsFiltered = PV.isFiltered, SV.isSchema = ZV.isSchema, SV.filterBitmask = ZV.filterBitmask, SV.tags = ZV.tags, SV.structSwitchEmitted = !1, SV.isRootTree = PV === IV, SV.shouldEmitSwitch = fV || VV.offset > tV || !SV.isRootTree, jV.forEachWithCtx(SV, qt)
        }
        return pV || fV || !this._isStreamBroadcastMode || this._emitStreamBroadcast(PV, VV), VV.offset > PV.byteLength ? (PV = this._resizeBuffer(PV, VV.offset), VV.offset = tV, this._encodeChannel(VV, XV, PV, tV, pV)) : PV.subarray(0, VV.offset)
      }
      encodeFullSync(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : VV.offset;
        this.root.pendingFilterRefresh.length > 0 && IP(this.root);
        const fV = void 0 !== tV,
          IV = this.state[TV],
          SV = this._encodeCtx;
        return SV.self = this, SV.buffer = XV, SV.it = VV, SV.view = tV, SV.isEncodeAll = !0, SV.hasView = fV, SV.emitFiltered = PV, SV.gen = ++this._fullSyncGen, SV.initialOffset = pV, SV.rootChangeTree = IV, ot(SV, IV), VV.offset > XV.byteLength ? (XV = this._resizeBuffer(XV, VV.offset), VV.offset = pV, this.encodeFullSync(VV, XV, PV, tV, pV)) : XV.subarray(0, VV.offset)
      }
      _resizeBuffer(VV, XV) {
        const PV = Math.ceil(XV / Jt.BUFFER_SIZE) * Jt.BUFFER_SIZE,
          tV = new Uint8Array(PV);
        return tV.set(VV), VV === this.sharedBuffer && (this.sharedBuffer = tV), tV
      }
      encodeAll() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(VV, XV, !1)
      }
      encodeAllView(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const pV = PV.offset;
        return tV = this.encodeFullSync(PV, tV, !0, VV, pV), Gt(tV.subarray(0, XV), tV.subarray(pV, PV.offset))
      }
      ensureCapacity(VV, XV) {
        if (XV + Jt.BUFFER_SIZE <= VV.byteLength) return VV;
        const PV = Math.ceil((XV + Jt.BUFFER_SIZE) / Jt.BUFFER_SIZE) * Jt.BUFFER_SIZE,
          tV = new Uint8Array(PV);
        return tV.set(VV.subarray(0, XV)), VV === this.sharedBuffer && (this.sharedBuffer = tV), tV
      }
      encodeView(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          fV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const IV = PV.offset;
        this._emitStreamPriority(VV);
        for (const gV of VV.changes.keys()) {
          const XV = VV.changes.get(gV),
            fV = this.root.changeTrees[gV];
          if (void 0 === fV) {
            VV.changes.delete(gV);
            continue
          }
          if (0 === XV.size) continue;
          const IV = fV.encDescriptor,
            jV = IV.encoder,
            ZV = IV.metadata,
            cV = fV.ref,
            kV = fV.refTarget;
          tV = this.ensureCapacity(tV, PV.offset), tV[PV.offset++] = 255, XX.number(tV, cV[SV], PV);
          for (const [gV, LV] of XV) {
            let XV;
            if (-1 === gV) {
              const VV = kV.tmpItems,
                XV = kV.deletedIndexes;
              for (let IV = 0; IV < VV.length; IV++) void 0 !== VV[IV] && !0 !== XV[IV] && jV(this, tV, fV, IV, pV.ADD, PV, !1, !0, ZV);
              continue
            }
            if ("number" === typeof gV) XV = gV;
            else {
              const PV = gV.indexInParent(cV);
              if (void 0 === PV) continue;
              if (XV = PV, LV === pV.ADD && fV.getChange(XV) === pV.DELETE) {
                VV.changes.delete(gV.ref[SV]);
                continue
              }
            }
            jV(this, tV, fV, XV, void 0 !== kV[bV](XV) && LV || pV.DELETE, PV, !1, !0, ZV)
          }
        }
        return VV.changes.clear(), tV = this.encode(PV, VV, tV), fV ? Gt(tV.subarray(0, XV), tV.subarray(IV, PV.offset)) : tV.subarray(IV, PV.offset)
      }
      encodeUnreliableView(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const pV = PV.offset;
        return tV = this.encodeUnreliable(PV, VV, tV, pV), Gt(tV.subarray(0, XV), tV.subarray(pV, PV.offset))
      }
      _emitStreamBroadcast(VV, XV) {
        const PV = this.root.streamTrees;
        for (const tV of PV) {
          const PV = tV,
            fV = PV[TV],
            IV = PV[SV];
          if (void 0 === IV) continue;
          const gV = PV._stream,
            jV = gV.broadcastDeletes,
            ZV = gV.broadcastPending,
            cV = gV.sentBroadcast,
            kV = jV.size > 0,
            LV = ZV.size > 0,
            wV = fV.encDescriptor,
            nV = wV.encoder,
            eV = wV.metadata;
          if (kV || LV) {
            if (VV[XV.offset++] = 255, XX.number(VV, IV, XV), kV) {
              for (const PV of jV) nV(this, VV, fV, PV, pV.DELETE, XV, !1, !1, eV);
              jV.clear()
            }
            const tV = gV.maxPerTick,
              LV = [];
            let wV = 0;
            const sV = [];
            for (const IV of ZV) {
              if (wV >= tV) break;
              const SV = PV[bV](IV);
              void 0 !== SV ? (nV(this, VV, fV, IV, pV.ADD, XV, !1, !1, eV), cV.add(IV), LV.push(SV), sV.push(IV), wV++) : sV.push(IV)
            }
            for (const VV of sV) ZV.delete(VV);
            for (const PV of LV) {
              const tV = PV[TV];
              if (void 0 === tV) continue;
              const fV = PV[SV];
              if (void 0 === fV) continue;
              VV[XV.offset++] = 255, XX.number(VV, fV, XV);
              const IV = tV.encDescriptor,
                gV = IV.encoder,
                jV = IV.metadata;
              tV.forEachLive((PV => {
                MX.hasUnreliableAtIndex(jV, PV) || gV(this, VV, tV, PV, pV.ADD, XV, !1, !1, jV)
              }))
            }
          }
          for (const tV of cV) {
            const pV = PV[bV](tV);
            if (void 0 === pV) continue;
            const fV = pV[TV];
            if (void 0 === fV || !fV.has()) continue;
            const IV = pV[SV];
            if (void 0 === IV) continue;
            VV[XV.offset++] = 255, XX.number(VV, IV, XV);
            const gV = fV.encDescriptor,
              jV = gV.encoder,
              ZV = gV.metadata;
            fV.forEach(((PV, tV) => {
              PV < 0 || MX.hasUnreliableAtIndex(ZV, PV) || jV(this, VV, fV, PV, tV, XV, !1, !1, ZV)
            }))
          }
        }
      }
      _emitStreamPriority(VV) {
        const XV = this.root.streamTrees;
        if (0 === XV.size) return;
        const PV = VV.id;
        for (const tV of XV) {
          const XV = tV,
            fV = XV._stream,
            IV = fV.pendingByView.get(PV);
          if (void 0 === IV || 0 === IV.size) continue;
          const gV = fV.priorityByView?.get(PV),
            jV = void 0 !== gV,
            ZV = fV.priority,
            cV = fV.maxPerTick,
            kV = [],
            LV = [];
          if (jV || void 0 !== ZV) {
            const PV = [],
              tV = [];
            let pV = 0;
            for (const fV of IV) {
              const IV = XV[bV](fV);
              if (void 0 === IV) {
                LV.push(fV);
                continue
              }
              const SV = jV ? gV(IV) : ZV(VV, IV);
              if (pV < cV) {
                let VV = pV++;
                for (; VV > 0 && tV[VV - 1] < SV;) tV[VV] = tV[VV - 1], PV[VV] = PV[VV - 1], VV--;
                tV[VV] = SV, PV[VV] = fV
              } else if (SV > tV[cV - 1]) {
                let VV = cV - 1;
                for (; VV > 0 && tV[VV - 1] < SV;) tV[VV] = tV[VV - 1], PV[VV] = PV[VV - 1], VV--;
                tV[VV] = SV, PV[VV] = fV
              }
            }
            for (let VV = 0; VV < pV; VV++) kV.push(PV[VV])
          } else
            for (const VV of IV) {
              if (kV.length >= cV) break;
              kV.push(VV)
            }
          for (const VV of LV) IV.delete(VV);
          const wV = kV.length;
          let nV = fV.sentByView.get(PV);
          void 0 === nV && (nV = new Set, fV.sentByView.set(PV, nV));
          for (let PV = 0; PV < wV; PV++) {
            const tV = kV[PV],
              fV = XV[bV](tV);
            if (void 0 === fV) {
              IV.delete(tV);
              continue
            }
            VV._addImmediate(fV);
            const gV = fV[TV];
            if (void 0 !== gV) {
              const XV = fV[SV];
              let PV = VV.changes.get(XV);
              void 0 === PV && (PV = new Map, VV.changes.set(XV, PV));
              const tV = gV.metadata;
              gV.forEachLive((VV => {
                MX.hasUnreliableAtIndex(tV, VV) || PV.set(VV, pV.ADD)
              }))
            }
            IV.delete(tV), nV.add(tV)
          }
        }
      }
      discardChanges() {
        const VV = this.root.changes;
        let XV = VV.next;
        const PV = this.root;
        for (; XV;) {
          const VV = XV.next;
          XV.changeTree.endEncode(), PV.releaseNode(XV), XV = VV
        }
        VV.next = void 0, VV.tail = void 0
      }
      discardUnreliableChanges() {
        const VV = this.root.unreliableChanges;
        let XV = VV.next;
        const PV = this.root;
        for (; XV;) {
          const VV = XV.next;
          XV.changeTree.endEncodeUnreliable(), PV.releaseNode(XV), XV = VV
        }
        VV.next = void 0, VV.tail = void 0
      }
      tryEncodeTypeId(VV, XV, PV, tV) {
        const pV = this.context.getTypeId(XV),
          fV = this.context.getTypeId(PV);
        void 0 !== fV ? pV !== fV && (VV[tV.offset++] = 213, XX.number(VV, fV, tV)) : console.warn(`@colyseus/schema WARNING: Class "${PV.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const VV = this.root;
        if (0 === VV.streamTrees.size) return !1;
        const XV = 0 === VV.activeViews.size;
        for (const PV of VV.streamTrees)
          if (XV ? dX(PV) : WX(PV, VV)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class Nt extends Error {
      constructor(VV) {
        super(VV), this.name = "DecodingWarning"
      }
    }
    const Rt = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Mt {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(VV, XV) {
        let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(VV, XV), void 0 === XV[SV] ? (Rt.value = VV, Object.defineProperty(XV, SV, Rt)) : XV[SV] !== VV && (XV[SV] = VV), PV && (this.refCount[VV] = (this.refCount[VV] || 0) + 1), this.deletedRefs.has(VV) && this.deletedRefs.delete(VV)
      }
      removeRef(VV) {
        const XV = this.refCount[VV];
        if (void 0 !== XV)
          if (0 !== XV)(this.refCount[VV] = XV - 1) <= 0 && this.deletedRefs.add(VV);
          else try {
            const XV = this.refs.get(VV);
            throw new Nt(`trying to remove refId '${VV}' with 0 refCount (${XV.constructor.name}: ${JSON.stringify(XV)})`)
          } catch (Ip) {
            console.warn(Ip)
          } else try {
            throw new Nt("trying to remove refId that doesn't exist: " + VV)
          } catch (Ip) {
            console.warn(Ip)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((VV => {
          if (this.refCount[VV] > 0) return;
          const XV = this.refs.get(VV),
            PV = XV.constructor[Symbol.metadata];
          if (null != PV)
            for (const tV in PV) {
              const VV = XV[PV[tV].name];
              if ("object" === typeof VV && VV) {
                const XV = VV[SV];
                void 0 === XV || this.deletedRefs.has(XV) || this.removeRef(XV)
              }
            } else "function" === typeof XV[wV] && Array.from(XV.values()).forEach((VV => {
              const XV = VV[SV];
              void 0 === XV || this.deletedRefs.has(XV) || this.removeRef(XV)
            }));
          this.refs.delete(VV), delete this.refCount[VV], delete this.callbacks[VV]
        })), this.deletedRefs.clear()
      }
      addCallback(VV, XV, PV) {
        if (void 0 === VV) {
          const VV = "number" === typeof XV ? pV[XV] : XV;
          throw new Error(`Can't addCallback on '${VV}' (refId is undefined)`)
        }
        return this.callbacks[VV] || (this.callbacks[VV] = {}), this.callbacks[VV][XV] || (this.callbacks[VV][XV] = []), this.callbacks[VV][XV].push(PV), () => this.removeCallback(VV, XV, PV)
      }
      removeCallback(VV, XV, PV) {
        const tV = this.callbacks?.[VV]?.[XV]?.indexOf(PV);
        void 0 !== tV && -1 !== tV && it(this.callbacks[VV][XV], tV)
      }
    }
    class At {
      context;
      state;
      root;
      currentRefId = 0;
      yG;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(VV, XV) {
        this.setState(VV), this.context = XV || new oX(VV.constructor)
      }
      setState(VV) {
        this.state = VV, this.root = new Mt, this.root.addRef(0, VV)
      }
      decode(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const pV = void 0 !== this.yG ? [] : null,
          fV = this.root,
          IV = VV.byteLength;
        let SV = PV.constructor[ZV];
        for (this.currentRefId = 0; XV.offset < IV;) {
          if (VV[XV.offset] == tV) {
            XV.offset++, PV[YV]?.();
            const tV = sX.number(VV, XV),
              pV = fV.refs.get(tV);
            pV ? (PV = pV, SV = PV.constructor[ZV], this.currentRefId = tV) : (console.error(`"refId" not found: ${tV}`, {
              previousRef: PV,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(VV, XV, IV));
            continue
          } - 1 !== SV(this, VV, XV, PV, pV) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(VV, XV, IV))
        }
        return PV[YV]?.(), null !== this.resyncVisited && function(VV, XV) {
          VV.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : oP(VV, VV.state, new Set, XV)
        }(this, pV), null !== pV && this.yG?.(pV), fV.garbageCollectDeletedRefs(), pV
      }
      decodeResync(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(VV, XV)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(VV, XV, PV) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const pV = {
          offset: XV.offset
        };
        for (; XV.offset < PV && (VV[XV.offset] !== tV || (pV.offset = XV.offset + 1, !this.root.refs.has(sX.number(VV, pV))));) XV.offset++
      }
      getInstanceType(VV, XV, PV) {
        let tV;
        if (213 === VV[XV.offset]) {
          XV.offset++;
          const PV = sX.number(VV, XV);
          tV = this.context.get(PV)
        }
        return tV || PV
      }
      createInstanceOfType(VV) {
        return VV.initializeForDecoder()
      }
      removeChildRefs(VV, XV) {
        const PV = "string" !== typeof VV[wV],
          tV = VV[SV];
        VV.forEach(((fV, IV) => {
          XV?.push({
            ref: VV,
            refId: tV,
            op: pV.DELETE,
            field: IV,
            value: void 0,
            previousValue: fV
          }), PV && this.root.removeRef(fV[SV])
        }))
      }
    }
    const yt = Ft({
        min: kt.float64(),
        max: kt.float64(),
        bits: kt.uint8(),
        mode: kt.uint8()
      }, "QuantizedDescriptor"),
      xt = Ft({
        name: kt.string(),
        type: kt.string(),
        referencedType: kt.number(),
        childPrimitive: kt.string(),
        quantized: kt.ref(yt).optional()
      }, "ReflectionField"),
      Ht = Ft({
        id: kt.number(),
        extendsId: kt.number(),
        fields: kt.array(xt)
      }, "ReflectionType"),
      mt = Ft({
        types: kt.array(Ht),
        rootType: kt.number()
      }, "Reflection");

    function Vp(VV) {
      const XV = VV.root,
        PV = XV.callbacks,
        tV = new WeakMap;
      let fV;

      function IV(VV, PV) {
        let jV = PV.instance?.constructor[Symbol.metadata] || VV,
          ZV = PV.instance && "function" === typeof PV.instance.forEach || VV && !rt.is(VV);
        if (jV && !ZV) {
          const VV = function(VV, pV, IV, gV) {
            return gV && void 0 !== PV.instance[pV] && !tV.has(fV) && IV(PV.instance[pV], void 0), XV.addCallback(VV[SV], pV, IV)
          };
          return new Proxy({
            listen: function(XV, pV) {
              let IV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (PV.instance) return VV(PV.instance, XV, pV, IV);
              {
                let SV = () => {};
                return PV.onInstanceAvailable(((PV, gV) => {
                  SV = VV(PV, XV, pV, IV && gV && !tV.has(fV))
                })), () => SV()
              }
            },
            onChange: function(VV) {
              return XV.addCallback(PV.instance[SV], pV.REPLACE, VV)
            },
            bindTo: function(VV, tV) {
              return tV || (tV = Object.keys(jV).map((VV => jV[VV].name))), XV.addCallback(PV.instance[SV], pV.REPLACE, (() => {
                tV.forEach((XV => VV[XV] = PV.instance[XV]))
              }))
            }
          }, {
            get(VV, XV) {
              const tV = jV[jV[XV]];
              if (tV) {
                const VV = PV.instance?.[XV],
                  pV = tV => {
                    const pV = gV(PV.instance).listen(XV, ((VV, XV) => {
                      tV(VV, !1), pV?.()
                    }), !1);
                    void 0 !== VV?.[SV] && tV(VV, !0)
                  };
                return IV(tV.type, {
                  instance: void 0 !== VV?.[SV] && VV,
                  parentInstance: PV.instance,
                  onInstanceAvailable: pV
                })
              }
              return VV[XV]
            },
            has: (VV, XV) => void 0 !== jV[XV],
            set(VV, XV, PV) {
              throw new Error("not allowed")
            },
            deleteProperty(VV, XV) {
              throw new Error("not allowed")
            }
          })
        } {
          const VV = function(VV, PV, IV) {
              return IV && VV.forEach(((VV, XV) => PV(VV, XV))), XV.addCallback(VV[SV], pV.ADD, ((VV, XV) => {
                tV.set(PV, !0), fV = PV, PV(VV, XV), tV.delete(PV), fV = void 0
              }))
            },
            IV = function(VV, PV) {
              return XV.addCallback(VV[SV], pV.DELETE, PV)
            },
            gV = function(VV, PV) {
              return XV.addCallback(VV[SV], pV.REPLACE, PV)
            };
          return new Proxy({
            uE: function(XV) {
              let pV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (PV.instance) return VV(PV.instance, XV, pV && !tV.has(fV));
              if (PV.onInstanceAvailable) {
                let IV = () => {};
                return PV.onInstanceAvailable(((PV, SV) => {
                  IV = VV(PV, XV, pV && SV && !tV.has(fV))
                })), () => IV()
              }
            },
            rG: function(VV) {
              if (PV.instance) return IV(PV.instance, VV);
              if (PV.onInstanceAvailable) {
                let XV = () => {};
                return PV.onInstanceAvailable((PV => {
                  XV = IV(PV, VV)
                })), () => XV()
              }
            },
            onChange: function(VV) {
              if (PV.instance) return gV(PV.instance, VV);
              if (PV.onInstanceAvailable) {
                let XV = () => {};
                return PV.onInstanceAvailable((PV => {
                  XV = gV(PV, VV)
                })), () => XV()
              }
            }
          }, {
            get(VV, XV) {
              if (!VV[XV]) throw new Error(`Can't access '${XV}' through callback proxy. access the instance directly.`);
              return VV[XV]
            },
            has: (VV, XV) => void 0 !== VV[XV],
            set(VV, XV, PV) {
              throw new Error("not allowed")
            },
            deleteProperty(VV, XV) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function gV(VV) {
        return IV(void 0, {
          instance: VV
        })
      }
      return VV.yG = function(VV) {
        const XV = new Set;
        for (let tV = 0, fV = VV.length; tV < fV; tV++) {
          const fV = VV[tV],
            IV = fV.refId,
            gV = fV.ref,
            jV = PV[IV];
          if (jV) {
            if ((fV.op & pV.DELETE) === pV.DELETE && rt.isSchema(fV.previousValue)) {
              const VV = PV[fV.previousValue[SV]]?.[pV.DELETE];
              for (let XV = VV?.length - 1; XV >= 0; XV--) VV[XV]()
            }
            if (rt.isSchema(gV)) {
              if (!XV.has(IV)) {
                const VV = jV?.[pV.REPLACE];
                for (let XV = VV?.length - 1; XV >= 0; XV--) VV[XV]()
              }
              if (jV.hasOwnProperty(fV.field)) {
                const VV = jV[fV.field];
                for (let XV = VV?.length - 1; XV >= 0; XV--) VV[XV](fV.value, fV.previousValue)
              }
            } else {
              if ((fV.op & pV.DELETE) === pV.DELETE) {
                if (void 0 !== fV.previousValue) {
                  const VV = jV[pV.DELETE];
                  for (let XV = VV?.length - 1; XV >= 0; XV--) VV[XV](fV.previousValue, fV.dynamicIndex ?? fV.field)
                }
                if ((fV.op & pV.ADD) === pV.ADD) {
                  const VV = jV[pV.ADD];
                  for (let XV = VV?.length - 1; XV >= 0; XV--) VV[XV](fV.value, fV.dynamicIndex ?? fV.field)
                }
              } else if ((fV.op & pV.ADD) === pV.ADD && fV.previousValue !== fV.value) {
                const VV = jV[pV.ADD];
                for (let XV = VV?.length - 1; XV >= 0; XV--) VV[XV](fV.value, fV.dynamicIndex ?? fV.field)
              }
              if (fV.value !== fV.previousValue && (void 0 !== fV.value || void 0 !== fV.previousValue)) {
                const VV = jV[pV.REPLACE];
                for (let XV = VV?.length - 1; XV >= 0; XV--) VV[XV](fV.value, fV.dynamicIndex ?? fV.field)
              }
            }
            XV.add(IV)
          }
        }
      }, gV
    }

    function Xp(VV, XV) {
      VV.yG = XV
    }
    mt.encode = function(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const PV = VV.context,
        tV = new mt,
        pV = new Jt(tV),
        fV = PV.schemas.get(VV.state.constructor);
      fV > 0 && (tV.rootType = fV);
      const IV = new Set,
        SV = {},
        gV = VV => {
          if (void 0 === VV.extendsId || IV.has(VV.extendsId)) {
            IV.add(VV.id), tV.types.push(VV);
            const XV = SV[VV.id];
            void 0 !== XV && (delete SV[VV.id], XV.forEach((VV => gV(VV))))
          } else void 0 === SV[VV.extendsId] && (SV[VV.extendsId] = []), SV[VV.extendsId].push(VV)
        };
      PV.schemas.forEach(((VV, XV) => {
        const tV = new Ht;
        tV.id = Number(VV);
        const pV = Object.getPrototypeOf(XV);
        pV !== rt && (tV.extendsId = PV.schemas.get(pV));
        const fV = XV[Symbol.metadata];
        if (fV !== pV[Symbol.metadata]) {
          const VV = fV[FV] ?? -1;
          for (let XV = 0; XV <= VV; XV++) {
            const VV = fV[XV];
            if (void 0 === VV) continue;
            const pV = VV.name;
            if (!Object.prototype.hasOwnProperty.call(fV, pV)) continue;
            const IV = new xt;
            let SV;
            if (IV.name = pV, "string" === typeof VV.type) SV = VV.type;
            else if (vX(VV.type)) {
              const XV = VV.type.quantized;
              SV = "quantized";
              const PV = new yt;
              PV.min = XV.min, PV.max = XV.max, PV.bits = XV.bits, PV.mode = XV.wrap ? 1 : 0, IV.quantized = PV
            } else {
              let XV;
              rt.is(VV.type) ? (SV = "ref", XV = VV.type) : (SV = Object.keys(VV.type)[0], "string" === typeof VV.type[SV] ? IV.childPrimitive = VV.type[SV] : XV = VV.type[SV]), IV.referencedType = XV ? PV.getTypeId(XV) : -1
            }
            IV.type = SV, tV.fields.push(IV)
          }
        }
        gV(tV)
      }));
      for (const jV in SV) SV[jV].forEach((VV => tV.types.push(VV)));
      return pV.encodeAll(XV).slice(0, XV.offset)
    }, mt.decode = function(VV, XV) {
      const PV = new mt;
      new At(PV).decode(VV, XV);
      const tV = new oX;
      PV.types.forEach((VV => {
        const XV = tV.get(VV.extendsId) ?? rt,
          PV = class extends XV {};
        oX.register(PV), tV.add(PV, VV.id)
      }), {});
      PV.types.forEach((VV => {
        const XV = tV.get(VV.id),
          pV = MX.initialize(XV),
          fV = [];
        let IV = VV;
        do {
          fV.push(IV), IV = PV.types.find((VV => VV.id === IV.extendsId))
        } while (IV);
        let SV = 0;
        fV.reverse().forEach((VV => {
          ((VV, XV, PV) => {
            XV.fields.forEach(((XV, pV) => {
              const fV = PV + pV;
              if (void 0 !== XV.quantized) {
                const PV = XV.quantized;
                MX.addField(VV, fV, XV.name, {
                  quantized: uX({
                    min: PV.min,
                    max: PV.max,
                    bits: PV.bits,
                    mode: 1 === PV.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== XV.referencedType) {
                const PV = XV.type,
                  pV = tV.get(XV.referencedType) ?? XV.childPrimitive;
                "ref" === PV ? MX.addField(VV, fV, XV.name, pV) : MX.addField(VV, fV, XV.name, {
                  [PV]: pV
                })
              } else MX.addField(VV, fV, XV.name, XV.type)
            }))
          })(pV, VV, SV), SV += VV.fields.length
        }))
      }));
      const pV = new(tV.get(PV.rootType || 0));
      return new At(pV, tV)
    }, mt.makeEncodable = function(VV) {
      const XV = VV[Symbol.metadata];
      if (!XV) return VV;
      const PV = XV[FV];
      if (void 0 === PV) return VV;
      for (let tV = 0; tV <= PV; tV++) {
        const PV = XV[tV];
        PV && MX.defineField(VV, XV, tV, PV.name, PV.type)
      }
      return Object.prototype.hasOwnProperty.call(VV, EV) && delete VV[EV], VV
    };
    class Pp {
      jc;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(VV) {
        this.jc = VV, this.jc.yG = this.yG.bind(this)
      }
      get callbacks() {
        return this.jc.root.callbacks
      }
      get state() {
        return this.jc.state
      }
      addCallback(VV, XV, PV) {
        return this.jc.root.addCallback(VV, XV, PV)
      }
      addCallbackOrWaitCollectionAvailable(VV, XV, PV, tV) {
        let fV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          IV = () => {};
        const gV = () => IV(),
          jV = VV[XV];
        if (jV && void 0 !== jV[SV]) return fV = fV && !1 === this.isTriggering, PV === pV.ADD && fV && jV.forEach(((VV, XV) => {
          tV(VV, XV)
        })), this.addCallback(jV[SV], PV, tV);
        {
          let pV;
          return pV = this.addCallback(VV[SV], XV, ((VV, XV) => {
            null !== VV && void 0 !== VV && (pV(), IV = this.addCallback(VV[SV], PV, tV))
          })), IV = pV, gV
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(VV, XV, PV) {
        let tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        tV = tV && !1 === this.isTriggering;
        const pV = VV[XV];
        return tV && null !== pV && void 0 !== pV && PV(pV, void 0), this.addCallback(VV[SV], XV, PV)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const VV = arguments.length <= 0 ? void 0 : arguments[0],
            XV = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(VV[SV], pV.REPLACE, XV)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], pV.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], pV.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      uE() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], pV.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], pV.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      rG() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], pV.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], pV.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(VV, XV, PV) {
        let tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const fV = VV.constructor[Symbol.metadata];
        PV || (PV = Object.keys(fV).filter((VV => !isNaN(Number(VV)))).map((VV => fV[VV].name)));
        const IV = () => {
          for (const tV of PV) {
            const PV = VV[tV];
            void 0 !== PV && (XV[tV] = PV)
          }
        };
        return tV && IV(), this.addCallback(VV[SV], pV.REPLACE, IV)
      }
      yG(VV) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let XV = 0, PV = VV.length; XV < PV; XV++) {
          const PV = VV[XV],
            tV = PV.refId,
            fV = PV.ref,
            IV = this.callbacks[tV];
          if (IV) {
            if ((PV.op & pV.DELETE) === pV.DELETE && rt.isSchema(PV.previousValue)) {
              const VV = PV.previousValue[SV],
                XV = this.callbacks[VV]?.[pV.DELETE];
              if (XV)
                for (let PV = XV.length - 1; PV >= 0; PV--) try {
                  XV[PV]()
                } catch (Ip) {
                  console.error(Ip)
                }
            }
            if (rt.isSchema(fV)) {
              if (!this.uniqueRefIds.has(tV)) {
                const VV = IV[pV.REPLACE];
                if (VV)
                  for (let XV = VV.length - 1; XV >= 0; XV--) try {
                    VV[XV]()
                  } catch (Ip) {
                    console.error(Ip)
                  }
              }
              const VV = IV[PV.field];
              if (VV)
                for (let XV = VV.length - 1; XV >= 0; XV--) try {
                  VV[XV](PV.value, PV.previousValue)
                } catch (Ip) {
                  console.error(Ip)
                }
            } else {
              const VV = PV.dynamicIndex ?? PV.field;
              if ((PV.op & pV.DELETE) === pV.DELETE) {
                if (void 0 !== PV.previousValue) {
                  const XV = IV[pV.DELETE];
                  if (XV)
                    for (let tV = XV.length - 1; tV >= 0; tV--) try {
                      XV[tV](PV.previousValue, VV)
                    } catch (Ip) {
                      console.error(Ip)
                    }
                }
                if ((PV.op & pV.ADD) === pV.ADD) {
                  const XV = IV[pV.ADD];
                  if (XV)
                    for (let tV = XV.length - 1; tV >= 0; tV--) try {
                      XV[tV](PV.value, VV)
                    } catch (Ip) {
                      console.error(Ip)
                    }
                }
              } else if ((PV.op & pV.ADD) === pV.ADD && PV.previousValue !== PV.value) {
                const XV = IV[pV.ADD];
                if (XV)
                  for (let tV = XV.length - 1; tV >= 0; tV--) try {
                    XV[tV](PV.value, VV)
                  } catch (Ip) {
                    console.error(Ip)
                  }
              }
              if (PV.value !== PV.previousValue) {
                const XV = IV[pV.REPLACE];
                if (XV)
                  for (let tV = XV.length - 1; tV >= 0; tV--) try {
                    XV[tV](VV, PV.value)
                  } catch (Ip) {
                    console.error(Ip)
                  }
              }
            }
            this.uniqueRefIds.add(tV)
          }
        }
        this.isTriggering = !1
      }
    }
    const tp = {
      get(VV) {
        if (VV instanceof At) return new Pp(VV);
        if ("jc" in VV.aY) return new Pp(VV.aY.jc);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(VV) {
        if (VV instanceof At) return Vp(VV);
        if ("jc" in VV.aY) return Vp(VV.aY.jc);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (VV, XV) => Xp(VV, XV)
    };
    class pp {
      _free = [];
      _factory;
      _maxSize;
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = VV, this._maxSize = XV.maxSize ?? 1 / 0;
        const PV = XV.preallocate ?? 0;
        for (let tV = 0; tV < PV; tV++) this._free.push(VV())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(VV) {
        rt.reset(VV), this._free.length < this._maxSize && this._free.push(VV)
      }
      get size() {
        return this._free.length
      }
    }

    function fp(VV) {
      return new pp((() => new VV), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    CX("map", {
      constructor: pt
    }), CX("array", {
      constructor: Pt
    }), CX("set", {
      constructor: It
    }), CX("collection", {
      constructor: ft
    })
  },
  10918: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      __addDisposableResource: () => vV,
      __assign: () => fV,
      __asyncDelegator: () => OV,
      __asyncGenerator: () => EV,
      __asyncValues: () => FV,
      __await: () => lV,
      __awaiter: () => LV,
      __classPrivateFieldGet: () => iV,
      __classPrivateFieldIn: () => uV,
      __classPrivateFieldSet: () => zV,
      __createBinding: () => wV,
      __decorate: () => SV,
      __disposeResources: () => BV,
      __esDecorate: () => jV,
      __exportStar: () => nV,
      __extends: () => pV,
      __generator: () => TV,
      __importDefault: () => aV,
      __importStar: () => dV,
      __makeTemplateObject: () => KV,
      __metadata: () => kV,
      __param: () => gV,
      __propKey: () => cV,
      __read: () => sV,
      __rest: () => IV,
      __rewriteRelativeImportExtension: () => QV,
      __runInitializers: () => ZV,
      __setFunctionName: () => bV,
      __spread: () => YV,
      __spreadArray: () => CV,
      __spreadArrays: () => UV,
      __values: () => eV,
      default: () => oV
    });
    var tV = function(VV, XV) {
      return tV = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(VV, XV) {
        VV.__proto__ = XV
      } || function(VV, XV) {
        for (var PV in XV) Object.prototype.hasOwnProperty.call(XV, PV) && (VV[PV] = XV[PV])
      }, tV(VV, XV)
    };

    function pV(VV, XV) {
      if ("function" !== typeof XV && null !== XV) throw new TypeError("Class extends value " + String(XV) + " is not a constructor or null");

      function PV() {
        this.constructor = VV
      }
      tV(VV, XV), VV.prototype = null === XV ? Object.create(XV) : (PV.prototype = XV.prototype, new PV)
    }
    var fV = function() {
      return fV = Object.assign || function(VV) {
        for (var XV, PV = 1, tV = arguments.length; PV < tV; PV++)
          for (var pV in XV = arguments[PV]) Object.prototype.hasOwnProperty.call(XV, pV) && (VV[pV] = XV[pV]);
        return VV
      }, fV.apply(this, arguments)
    };

    function IV(VV, XV) {
      var PV = {};
      for (var tV in VV) Object.prototype.hasOwnProperty.call(VV, tV) && XV.indexOf(tV) < 0 && (PV[tV] = VV[tV]);
      if (null != VV && "function" === typeof Object.getOwnPropertySymbols) {
        var pV = 0;
        for (tV = Object.getOwnPropertySymbols(VV); pV < tV.length; pV++) XV.indexOf(tV[pV]) < 0 && Object.prototype.propertyIsEnumerable.call(VV, tV[pV]) && (PV[tV[pV]] = VV[tV[pV]])
      }
      return PV
    }

    function SV(VV, XV, PV, tV) {
      var pV, fV = arguments.length,
        IV = fV < 3 ? XV : null === tV ? tV = Object.getOwnPropertyDescriptor(XV, PV) : tV;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) IV = Reflect.decorate(VV, XV, PV, tV);
      else
        for (var SV = VV.length - 1; SV >= 0; SV--)(pV = VV[SV]) && (IV = (fV < 3 ? pV(IV) : fV > 3 ? pV(XV, PV, IV) : pV(XV, PV)) || IV);
      return fV > 3 && IV && Object.defineProperty(XV, PV, IV), IV
    }

    function gV(VV, XV) {
      return function(PV, tV) {
        XV(PV, tV, VV)
      }
    }

    function jV(VV, XV, PV, tV, pV, fV) {
      function IV(VV) {
        if (void 0 !== VV && "function" !== typeof VV) throw new TypeError("Function expected");
        return VV
      }
      for (var SV, gV = tV.kind, jV = "getter" === gV ? "get" : "setter" === gV ? "set" : "value", ZV = !XV && VV ? tV.static ? VV : VV.prototype : null, cV = XV || (ZV ? Object.getOwnPropertyDescriptor(ZV, tV.name) : {}), bV = !1, kV = PV.length - 1; kV >= 0; kV--) {
        var LV = {};
        for (var TV in tV) LV[TV] = "access" === TV ? {} : tV[TV];
        for (var TV in tV.access) LV.access[TV] = tV.access[TV];
        LV.addInitializer = function(VV) {
          if (bV) throw new TypeError("Cannot add initializers after decoration has completed");
          fV.push(IV(VV || null))
        };
        var wV = (0, PV[kV])("accessor" === gV ? {
          get: cV.get,
          set: cV.set
        } : cV[jV], LV);
        if ("accessor" === gV) {
          if (void 0 === wV) continue;
          if (null === wV || "object" !== typeof wV) throw new TypeError("Object expected");
          (SV = IV(wV.get)) && (cV.get = SV), (SV = IV(wV.set)) && (cV.set = SV), (SV = IV(wV.init)) && pV.unshift(SV)
        } else(SV = IV(wV)) && ("field" === gV ? pV.unshift(SV) : cV[jV] = SV)
      }
      ZV && Object.defineProperty(ZV, tV.name, cV), bV = !0
    }

    function ZV(VV, XV, PV) {
      for (var tV = arguments.length > 2, pV = 0; pV < XV.length; pV++) PV = tV ? XV[pV].call(VV, PV) : XV[pV].call(VV);
      return tV ? PV : void 0
    }

    function cV(VV) {
      return "symbol" === typeof VV ? VV : "".concat(VV)
    }

    function bV(VV, XV, PV) {
      return "symbol" === typeof XV && (XV = XV.description ? "[".concat(XV.description, "]") : ""), Object.defineProperty(VV, "name", {
        configurable: !0,
        value: PV ? "".concat(PV, " ", XV) : XV
      })
    }

    function kV(VV, XV) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(VV, XV)
    }

    function LV(VV, XV, PV, tV) {
      return new(PV || (PV = Promise))((function(pV, fV) {
        function IV(VV) {
          try {
            gV(tV.next(VV))
          } catch (XV) {
            fV(XV)
          }
        }

        function SV(VV) {
          try {
            gV(tV.throw(VV))
          } catch (XV) {
            fV(XV)
          }
        }

        function gV(VV) {
          var XV;
          VV.done ? pV(VV.value) : (XV = VV.value, XV instanceof PV ? XV : new PV((function(VV) {
            VV(XV)
          }))).then(IV, SV)
        }
        gV((tV = tV.apply(VV, XV || [])).next())
      }))
    }

    function TV(VV, XV) {
      var PV, tV, pV, fV = {
          label: 0,
          sent: function() {
            if (1 & pV[0]) throw pV[1];
            return pV[1]
          },
          trys: [],
          ops: []
        },
        IV = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return IV.next = SV(0), IV.throw = SV(1), IV.return = SV(2), "function" === typeof Symbol && (IV[Symbol.iterator] = function() {
        return this
      }), IV;

      function SV(SV) {
        return function(gV) {
          return function(SV) {
            if (PV) throw new TypeError("Generator is already executing.");
            for (; IV && (IV = 0, SV[0] && (fV = 0)), fV;) try {
              if (PV = 1, tV && (pV = 2 & SV[0] ? tV.return : SV[0] ? tV.throw || ((pV = tV.return) && pV.call(tV), 0) : tV.next) && !(pV = pV.call(tV, SV[1])).done) return pV;
              switch (tV = 0, pV && (SV = [2 & SV[0], pV.value]), SV[0]) {
                case 0:
                case 1:
                  pV = SV;
                  break;
                case 4:
                  return fV.label++, {
                    value: SV[1],
                    done: !1
                  };
                case 5:
                  fV.label++, tV = SV[1], SV = [0];
                  continue;
                case 7:
                  SV = fV.ops.pop(), fV.trys.pop();
                  continue;
                default:
                  if (!(pV = (pV = fV.trys).length > 0 && pV[pV.length - 1]) && (6 === SV[0] || 2 === SV[0])) {
                    fV = 0;
                    continue
                  }
                  if (3 === SV[0] && (!pV || SV[1] > pV[0] && SV[1] < pV[3])) {
                    fV.label = SV[1];
                    break
                  }
                  if (6 === SV[0] && fV.label < pV[1]) {
                    fV.label = pV[1], pV = SV;
                    break
                  }
                  if (pV && fV.label < pV[2]) {
                    fV.label = pV[2], fV.ops.push(SV);
                    break
                  }
                  pV[2] && fV.ops.pop(), fV.trys.pop();
                  continue
              }
              SV = XV.call(VV, fV)
            } catch (gV) {
              SV = [6, gV], tV = 0
            } finally {
              PV = pV = 0
            }
            if (5 & SV[0]) throw SV[1];
            return {
              value: SV[0] ? SV[1] : void 0,
              done: !0
            }
          }([SV, gV])
        }
      }
    }
    var wV = Object.create ? function(VV, XV, PV, tV) {
      void 0 === tV && (tV = PV);
      var pV = Object.getOwnPropertyDescriptor(XV, PV);
      pV && !("get" in pV ? !XV.__esModule : pV.writable || pV.configurable) || (pV = {
        enumerable: !0,
        get: function() {
          return XV[PV]
        }
      }), Object.defineProperty(VV, tV, pV)
    } : function(VV, XV, PV, tV) {
      void 0 === tV && (tV = PV), VV[tV] = XV[PV]
    };

    function nV(VV, XV) {
      for (var PV in VV) "default" === PV || Object.prototype.hasOwnProperty.call(XV, PV) || wV(XV, VV, PV)
    }

    function eV(VV) {
      var XV = "function" === typeof Symbol && Symbol.iterator,
        PV = XV && VV[XV],
        tV = 0;
      if (PV) return PV.call(VV);
      if (VV && "number" === typeof VV.length) return {
        next: function() {
          return VV && tV >= VV.length && (VV = void 0), {
            value: VV && VV[tV++],
            done: !VV
          }
        }
      };
      throw new TypeError(XV ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function sV(VV, XV) {
      var PV = "function" === typeof Symbol && VV[Symbol.iterator];
      if (!PV) return VV;
      var tV, pV, fV = PV.call(VV),
        IV = [];
      try {
        for (;
          (void 0 === XV || XV-- > 0) && !(tV = fV.next()).done;) IV.push(tV.value)
      } catch (SV) {
        pV = {
          error: SV
        }
      } finally {
        try {
          tV && !tV.done && (PV = fV.return) && PV.call(fV)
        } finally {
          if (pV) throw pV.error
        }
      }
      return IV
    }

    function YV() {
      for (var VV = [], XV = 0; XV < arguments.length; XV++) VV = VV.concat(sV(arguments[XV]));
      return VV
    }

    function UV() {
      for (var VV = 0, XV = 0, PV = arguments.length; XV < PV; XV++) VV += arguments[XV].length;
      var tV = Array(VV),
        pV = 0;
      for (XV = 0; XV < PV; XV++)
        for (var fV = arguments[XV], IV = 0, SV = fV.length; IV < SV; IV++, pV++) tV[pV] = fV[IV];
      return tV
    }

    function CV(VV, XV, PV) {
      if (PV || 2 === arguments.length)
        for (var tV, pV = 0, fV = XV.length; pV < fV; pV++) !tV && pV in XV || (tV || (tV = Array.prototype.slice.call(XV, 0, pV)), tV[pV] = XV[pV]);
      return VV.concat(tV || Array.prototype.slice.call(XV))
    }

    function lV(VV) {
      return this instanceof lV ? (this.v = VV, this) : new lV(VV)
    }

    function EV(VV, XV, PV) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var tV, pV = PV.apply(VV, XV || []),
        fV = [];
      return tV = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), IV("next"), IV("throw"), IV("return", (function(VV) {
        return function(XV) {
          return Promise.resolve(XV).then(VV, jV)
        }
      })), tV[Symbol.asyncIterator] = function() {
        return this
      }, tV;

      function IV(VV, XV) {
        pV[VV] && (tV[VV] = function(XV) {
          return new Promise((function(PV, tV) {
            fV.push([VV, XV, PV, tV]) > 1 || SV(VV, XV)
          }))
        }, XV && (tV[VV] = XV(tV[VV])))
      }

      function SV(VV, XV) {
        try {
          (PV = pV[VV](XV)).value instanceof lV ? Promise.resolve(PV.value.v).then(gV, jV) : ZV(fV[0][2], PV)
        } catch (tV) {
          ZV(fV[0][3], tV)
        }
        var PV
      }

      function gV(VV) {
        SV("next", VV)
      }

      function jV(VV) {
        SV("throw", VV)
      }

      function ZV(VV, XV) {
        VV(XV), fV.shift(), fV.length && SV(fV[0][0], fV[0][1])
      }
    }

    function OV(VV) {
      var XV, PV;
      return XV = {}, tV("next"), tV("throw", (function(VV) {
        throw VV
      })), tV("return"), XV[Symbol.iterator] = function() {
        return this
      }, XV;

      function tV(tV, pV) {
        XV[tV] = VV[tV] ? function(XV) {
          return (PV = !PV) ? {
            value: lV(VV[tV](XV)),
            done: !1
          } : pV ? pV(XV) : XV
        } : pV
      }
    }

    function FV(VV) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var XV, PV = VV[Symbol.asyncIterator];
      return PV ? PV.call(VV) : (VV = eV(VV), XV = {}, tV("next"), tV("throw"), tV("return"), XV[Symbol.asyncIterator] = function() {
        return this
      }, XV);

      function tV(PV) {
        XV[PV] = VV[PV] && function(XV) {
          return new Promise((function(tV, pV) {
            (function(VV, XV, PV, tV) {
              Promise.resolve(tV).then((function(XV) {
                VV({
                  value: XV,
                  done: PV
                })
              }), XV)
            })(tV, pV, (XV = VV[PV](XV)).done, XV.value)
          }))
        }
      }
    }

    function KV(VV, XV) {
      return Object.defineProperty ? Object.defineProperty(VV, "raw", {
        value: XV
      }) : VV.raw = XV, VV
    }
    var rV = Object.create ? function(VV, XV) {
        Object.defineProperty(VV, "default", {
          enumerable: !0,
          value: XV
        })
      } : function(VV, XV) {
        VV.default = XV
      },
      WV = function(VV) {
        return WV = Object.getOwnPropertyNames || function(VV) {
          var XV = [];
          for (var PV in VV) Object.prototype.hasOwnProperty.call(VV, PV) && (XV[XV.length] = PV);
          return XV
        }, WV(VV)
      };

    function dV(VV) {
      if (VV && VV.__esModule) return VV;
      var XV = {};
      if (null != VV)
        for (var PV = WV(VV), tV = 0; tV < PV.length; tV++) "default" !== PV[tV] && wV(XV, VV, PV[tV]);
      return rV(XV, VV), XV
    }

    function aV(VV) {
      return VV && VV.__esModule ? VV : {
        default: VV
      }
    }

    function iV(VV, XV, PV, tV) {
      if ("a" === PV && !tV) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof XV ? VV !== XV || !tV : !XV.has(VV)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === PV ? tV : "a" === PV ? tV.call(VV) : tV ? tV.value : XV.get(VV)
    }

    function zV(VV, XV, PV, tV, pV) {
      if ("m" === tV) throw new TypeError("Private method is not writable");
      if ("a" === tV && !pV) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof XV ? VV !== XV || !pV : !XV.has(VV)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === tV ? pV.call(VV, PV) : pV ? pV.value = PV : XV.set(VV, PV), PV
    }

    function uV(VV, XV) {
      if (null === XV || "object" !== typeof XV && "function" !== typeof XV) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof VV ? XV === VV : VV.has(XV)
    }

    function vV(VV, XV, PV) {
      if (null !== XV && void 0 !== XV) {
        if ("object" !== typeof XV && "function" !== typeof XV) throw new TypeError("Object expected.");
        var tV, pV;
        if (PV) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          tV = XV[Symbol.asyncDispose]
        }
        if (void 0 === tV) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          tV = XV[Symbol.dispose], PV && (pV = tV)
        }
        if ("function" !== typeof tV) throw new TypeError("Object not disposable.");
        pV && (tV = function() {
          try {
            pV.call(this)
          } catch (VV) {
            return Promise.reject(VV)
          }
        }), VV.stack.push({
          value: XV,
          dispose: tV,
          async: PV
        })
      } else PV && VV.stack.push({
        async: !0
      });
      return XV
    }
    var DV = "function" === typeof SuppressedError ? SuppressedError : function(VV, XV, PV) {
      var tV = new Error(PV);
      return tV.name = "SuppressedError", tV.error = VV, tV.suppressed = XV, tV
    };

    function BV(VV) {
      function XV(XV) {
        VV.error = VV.hasError ? new DV(XV, VV.error, "An error was suppressed during disposal.") : XV, VV.hasError = !0
      }
      var PV, tV = 0;
      return function pV() {
        for (; PV = VV.stack.pop();) try {
          if (!PV.async && 1 === tV) return tV = 0, VV.stack.push(PV), Promise.resolve().then(pV);
          if (PV.dispose) {
            var fV = PV.dispose.call(PV.value);
            if (PV.async) return tV |= 2, Promise.resolve(fV).then(pV, (function(VV) {
              return XV(VV), pV()
            }))
          } else tV |= 1
        } catch (IV) {
          XV(IV)
        }
        if (1 === tV) return VV.hasError ? Promise.reject(VV.error) : Promise.resolve();
        if (VV.hasError) throw VV.error
      }()
    }

    function QV(VV, XV) {
      return "string" === typeof VV && /^\.\.?\//.test(VV) ? VV.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(VV, PV, tV, pV, fV) {
        return PV ? XV ? ".jsx" : ".js" : !tV || pV && fV ? tV + pV + "." + fV.toLowerCase() + "js" : VV
      })) : VV
    }
    const oV = {
      __extends: pV,
      __assign: fV,
      __rest: IV,
      __decorate: SV,
      __param: gV,
      __esDecorate: jV,
      __runInitializers: ZV,
      __propKey: cV,
      __setFunctionName: bV,
      __metadata: kV,
      __awaiter: LV,
      __generator: TV,
      __createBinding: wV,
      __exportStar: nV,
      __values: eV,
      __read: sV,
      __spread: YV,
      __spreadArrays: UV,
      __spreadArray: CV,
      __await: lV,
      __asyncGenerator: EV,
      __asyncDelegator: OV,
      __asyncValues: FV,
      __makeTemplateObject: KV,
      __importStar: dV,
      __importDefault: aV,
      __classPrivateFieldGet: iV,
      __classPrivateFieldSet: zV,
      __classPrivateFieldIn: uV,
      __addDisposableResource: vV,
      __disposeResources: BV,
      __rewriteRelativeImportExtension: QV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);