export const id = 112;
export const ids = [112];
export const modules = {
  6234: (VV, XV, PV) => {
    PV.d(XV, {
      $b: () => NV,
      A: () => AV,
      Ab: () => JV,
      B: () => EV,
      C: () => lV,
      D: () => IV,
      Eb: () => hV,
      Gb: () => vV,
      H: () => SV,
      J: () => tV,
      Jb: () => QV,
      Kb: () => DV,
      L: () => fV,
      O: () => UV,
      Ob: () => nV,
      Rb: () => WV,
      S: () => mV,
      U: () => bV,
      Vb: () => rV,
      W: () => kV,
      Yb: () => BV,
      _: () => cV,
      bb: () => ZV,
      bc: () => oV,
      cb: () => gV,
      e: () => sV,
      ec: () => qV,
      fb: () => CV,
      gc: () => GV,
      i: () => eV,
      ib: () => jV,
      kb: () => wV,
      kc: () => FV,
      m: () => xV,
      mb: () => TV,
      nc: () => KV,
      ob: () => dV,
      oc: () => MV,
      q: () => YV,
      sb: () => iV,
      sc: () => pV,
      t: () => yV,
      tb: () => zV,
      u: () => LV,
      vb: () => aV,
      w: () => OV,
      wb: () => uV,
      wc: () => HV,
      zb: () => RV
    });
    const tV = 32,
      pV = 33.333333333333336,
      fV = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31
      },
      IV = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      SV = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      gV = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      jV = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      ZV = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      cV = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      bV = 14,
      kV = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13
      },
      LV = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      TV = 8,
      wV = 1,
      nV = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      eV = 6,
      sV = 1,
      YV = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      UV = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      CV = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      lV = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      EV = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      OV = 4,
      FV = 4,
      KV = 65535,
      rV = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      WV = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      dV = 88,
      aV = 0,
      iV = 24,
      zV = 48,
      uV = 80,
      vV = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      DV = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      BV = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      QV = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      oV = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      hV = 65535,
      qV = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      GV = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      JV = 2,
      NV = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      RV = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      MV = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      AV = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      yV = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      xV = 8,
      HV = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      mV = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  6229: (VV, XV, PV) => {
    PV.d(XV, {
      $: () => tV.D,
      $d: () => QV,
      B: () => WV,
      Bd: () => tV.gc,
      Be: () => zV,
      Cb: () => JV,
      Cc: () => eV,
      D: () => IV,
      Fb: () => XX,
      Fd: () => bV,
      Fe: () => gV,
      G: () => iV,
      Gc: () => fX,
      H: () => TX,
      Hb: () => xV,
      I: () => HV,
      Id: () => KV,
      Ie: () => DV,
      J: () => tV.t,
      Jb: () => tV.U,
      Jc: () => tV.ob,
      K: () => jV,
      Lb: () => PX,
      Mc: () => tV.sb,
      Md: () => tV.kc,
      Me: () => eX,
      N: () => tV.u,
      Nd: () => tV.nc,
      Od: () => tV.sc,
      P: () => VX,
      Pb: () => pX,
      Pc: () => tV.tb,
      Pe: () => LV,
      Sd: () => fV,
      T: () => tV.w,
      Tb: () => tV.W,
      Tc: () => tV.vb,
      Td: () => nV,
      Uc: () => tV.wb,
      Ud: () => ZX,
      W: () => yV,
      Wb: () => tV.cb,
      Wc: () => tV.Eb,
      X: () => tV.C,
      Xd: () => oV,
      Yc: () => wX,
      Yd: () => qV,
      Zb: () => pV.e,
      _c: () => bX,
      bb: () => tV.H,
      bc: () => OV,
      bd: () => IX,
      be: () => NV,
      c: () => tX,
      d: () => wV,
      eb: () => cV,
      ec: () => BV,
      fc: () => dV,
      fd: () => tV.Gb,
      gb: () => sV,
      ge: () => GV,
      h: () => TV,
      hc: () => rV,
      hd: () => tV.Jb,
      ib: () => tV.J,
      kc: () => tV.fb,
      kd: () => tV.Kb,
      ke: () => MV,
      l: () => cX,
      lb: () => tV.L,
      ob: () => hV,
      oc: () => aV,
      od: () => mV,
      oe: () => RV,
      p: () => FV,
      pd: () => tV.Rb,
      pe: () => jX,
      qc: () => CV,
      qe: () => nX,
      re: () => UV,
      s: () => EV,
      sb: () => SX,
      sd: () => tV.Vb,
      tc: () => gX,
      te: () => AV,
      vb: () => ZV,
      vd: () => tV.Yb,
      w: () => tV.m,
      wd: () => tV.bc,
      xc: () => YV,
      xe: () => vV,
      yc: () => kX,
      yd: () => tV.ec,
      ye: () => uV,
      z: () => LX,
      zb: () => tV.O,
      zc: () => pV.j
    });
    var tV = PV(6234),
      pV = PV(3698);
    const fV = Math.round(1e3 / tV.sc),
      IV = 4,
      SV = 2;

    function gV() {
      return crypto.getRandomValues(new Uint32Array(SV))
    }
    const jV = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      ZV = 16,
      cV = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      bV = 3,
      kV = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function LV(VV) {
      return (VV.nametagsHidden ? lV.NametagsHidden : 0) | (VV.crouchToggle ? lV.CrouchToggle : 0) | (VV.bhopDisabled ? lV.BhopDisabled : 0) | (VV.disableBobbing ? lV.DisableBobbing : 0) | (VV.hitFreezeOff ? lV.HitFreezeOff : 0) | (VV.hitFreezeFull ? lV.HitFreezeFull : 0) | (null !== VV.ezTowering ? lV.EzTowering : 0) | ("jump" === VV.ezTowering ? lV.EzTowerJump : 0) | (VV.ezBridging ? lV.EzBridging : 0) | (VV.showChunkBorders ? lV.ShowChunkBorders : 0) | (VV.touchWalk ? lV.TouchWalk : 0) | (VV.edgeGuard ? lV.EdgeGuard : 0) | (VV.edgeGuardLong ? lV.EdgeGuardLong : 0)
    }
    const TV = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      wV = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      nV = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      eV = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      sV = 5,
      YV = 4294967295;

    function UV(VV) {
      const XV = {
        off: 0,
        lit: kV.CellLight,
        all: kV.CellLight | kV.CellLightUnlit
      } [VV.cellLight];
      return (VV.showFog ? kV.ShowFog : 0) | (VV.lighting ? kV.Lighting : 0) | (VV.chunkFade ? kV.ChunkFade : 0) | XV
    }
    const CV = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      lV = {
        NametagsHidden: 1,
        CrouchToggle: 2,
        BhopDisabled: 4,
        DisableBobbing: 8,
        EzTowering: 16,
        EzBridging: 32,
        ShowChunkBorders: 64,
        TouchWalk: 128,
        EdgeGuard: 256,
        EdgeGuardLong: 512,
        EzTowerJump: 1024,
        HitFreezeOff: 2048,
        HitFreezeFull: 4096,
        All: 8191
      },
      EV = {
        Release: 1,
        KeepTouches: 2
      },
      OV = {
        Point: 1,
        Stamped: 2
      },
      FV = {
        Add: 1,
        Clear: 2
      },
      KV = 1,
      rV = 8,
      WV = 16777215,
      dV = 4,
      aV = {
        Resume: 1
      },
      iV = {
        Held: 1
      };

    function zV(VV, XV) {
      return (VV | XV << 8) >>> 0
    }

    function uV(VV) {
      return 255 & VV
    }

    function vV(VV) {
      return VV >>> 8
    }

    function DV(VV) {
      return VV + 3 & -4
    }
    const BV = 16777216,
      QV = 20;
    const oV = 8,
      hV = 8,
      qV = 16777216,
      GV = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      JV = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      NV = 16,
      RV = {
        Lost: 0,
        Gone: 1
      },
      MV = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function AV(VV) {
      return VV === MV.WorldgenSeed || VV === MV.Generate
    }
    const yV = 4,
      xV = 99,
      HV = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      mV = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      VX = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      XX = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      PX = 12,
      tX = 16,
      pX = 4,
      fX = 12,
      IX = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      SX = 4,
      gX = 8,
      jX = 8,
      ZX = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      cX = {
        Crit: 1,
        HitSelf: 2
      },
      bX = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      kX = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      LX = 12,
      TX = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      wX = 67108864;

    function nX(VV) {
      for (const [XV, PV] of Object.entries(tV.t))
        if (PV === VV) return XV;
      return `Unknown${VV}`
    }

    function eX(VV) {
      return {
        status: VV[tV.L.Status],
        lastError: VV[tV.L.LastError],
        lastErrorDetail: VV[tV.L.LastErrorDetail],
        errorCount: VV[tV.L.ErrorCount],
        frameIndex: VV[tV.L.FrameIndex],
        tickIndex: VV[tV.L.TickIndex],
        renderPending: VV[tV.L.RenderPending],
        firstView: VV[tV.L.FirstView],
        chunksCancelled: VV[tV.L.ChunksCancelled]
      }
    }
  },
  6225: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV,
      f: () => fV,
      h: () => pV
    });
    var tV = PV(6229);

    function pV(VV) {
      return "none" !== VV
    }

    function fV(VV, XV) {
      if (!VV) return "none";
      switch (XV) {
        case tV.bb.Drawn:
          return "drawn";
        case tV.bb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function IV(VV) {
      return "drawn" === VV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);