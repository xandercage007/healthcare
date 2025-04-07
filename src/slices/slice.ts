import {createSlice, Draft} from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface GlobalState {
  backdrop: boolean
  backdropFloatingButton: boolean
  mobileDirectionModal:boolean
}

const initialState: GlobalState = {
  backdrop: false,
  backdropFloatingButton:false,
  mobileDirectionModal:false
}


export const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    backDropAction: (state:Draft<GlobalState>, action: PayloadAction<GlobalState["backdrop"]>) => {
      state.backdrop = action.payload
    },
    backDropFloatingAction: (state:Draft<GlobalState>, action: PayloadAction<GlobalState["backdropFloatingButton"]>) => {
      state.backdropFloatingButton = action.payload
    },
    mobileDirectionModalAction: (state:Draft<GlobalState>, action: PayloadAction<GlobalState["mobileDirectionModal"]>) => {
      state.mobileDirectionModal = action.payload
    },
  },
})

export const {
  backDropAction,
  backDropFloatingAction,
  mobileDirectionModalAction
} = appSlice.actions

export default appSlice.reducer