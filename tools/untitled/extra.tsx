// @ts-nocheck
import React from 'react';
import {DialogTrigger,ModalOverlay,Modal,Dialog} from '@/components/application/modals/modal';
import {SlideoutMenu} from '@/components/application/slideout-menus/slideout-menu';
import {EmptyState} from '@/components/application/empty-state/empty-state';
import {Button} from '@/components/base/buttons/button';
import {CloseButton} from '@/components/base/buttons/close-button';
import {FeaturedIcon} from '@/components/foundations/featured-icon/featured-icon';
import {RatingStars} from '@/components/foundations/rating-stars';
import * as RB from '@/components/foundations/rating-badge';
import * as QR from '@/components/shared-assets/qr-code';
import {CheckCircle,Plus} from '@untitledui/icons';
export const ModalDemo=()=><DialogTrigger><Button size="md">Open modal</Button><ModalOverlay isDismissable><Modal className="max-w-100"><Dialog aria-label="Changes saved">{({close})=><div className="flex w-full flex-col gap-6 p-6"><FeaturedIcon color="success" theme="light" size="lg" icon={CheckCircle}/><div><h2 className="text-md font-semibold text-primary">Limits approved</h2><p className="mt-1 text-sm text-tertiary">The new counterparty limits are active from tomorrow.</p></div><div className="flex gap-3"><Button className="flex-1" color="secondary" onClick={close}>Cancel</Button><Button className="flex-1" onClick={close}>Confirm</Button></div></div>}</Dialog></Modal></ModalOverlay></DialogTrigger>;
export const DrawerDemo=()=><SlideoutMenu.Trigger><Button size="md">Open drawer</Button><SlideoutMenu isDismissable>{({close})=><><SlideoutMenu.Header onClose={close}><h2 className="text-lg font-semibold text-primary">Trade details</h2><p className="text-sm text-tertiary">Reference NW-20418</p></SlideoutMenu.Header><SlideoutMenu.Content><p className="text-sm text-secondary">Notional, counterparty and settlement terms.</p></SlideoutMenu.Content></>}</SlideoutMenu></SlideoutMenu.Trigger>;
export const EmptyDemo=()=><EmptyState size="md"><EmptyState.Header><EmptyState.FeaturedIcon/></EmptyState.Header><EmptyState.Content><EmptyState.Title>No projects found</EmptyState.Title><EmptyState.Description>Your search did not match any projects. Please try again.</EmptyState.Description></EmptyState.Content><EmptyState.Footer><Button size="md" color="secondary">Clear search</Button><Button size="md" iconLeading={Plus}>New project</Button></EmptyState.Footer></EmptyState>;
export const StarsDemo=()=>{const [r,s]=React.useState(4);return <div className="flex flex-col items-center gap-3"><RatingStars rating={r}/><RatingStars rating={3.5}/></div>};
export const BadgeDemo=()=>{const C=Object.values(RB).find(x=>typeof x==='function');return <C rating={5} title="Best design tool" subtitle="2,000+ reviews"/>};
export const QrDemo=()=>{const C=QR.QRCode??Object.values(QR).find(x=>typeof x==='function');return <C value="https://www.untitledui.com/" size="lg"/>};
