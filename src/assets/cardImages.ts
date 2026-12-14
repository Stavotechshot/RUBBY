import amazonGiftCardImg from './images/amazon_gift_card_1791830811971.jpg';
import appleGiftCardImg from './images/apple_gift_card_1791830736615.jpg';
import avatarTraderVipImg from './images/avatar_trader_vip_1791674394339.jpg';
import googlePlayCardImg from './images/google_play_card_1791830862088.jpg';
import razerGoldCardImg from './images/razer_gold_card_1791830772750.jpg';
import rubbyVirtualCardImg from './images/rubby_virtual_card_1791830834821.jpg';
import steamWalletCardImg from './images/steam_wallet_card_1791830754810.jpg';
import vanillaVisaCardImg from './images/vanilla_visa_card_1791830790321.jpg';

export {
  amazonGiftCardImg,
  appleGiftCardImg,
  avatarTraderVipImg,
  googlePlayCardImg,
  razerGoldCardImg,
  rubbyVirtualCardImg,
  steamWalletCardImg,
  vanillaVisaCardImg,
};

/**
 * Ensures cached localStorage profile records referencing raw `/src/assets/images/...` paths
 * resolve cleanly to the Vite-bundled asset URL in production builds.
 */
export function resolveBundledAvatar(avatar?: string | null): string {
  if (!avatar || avatar.startsWith('/src/assets/')) {
    return avatarTraderVipImg;
  }
  return avatar;
}
