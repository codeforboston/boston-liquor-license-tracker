import { useState } from 'react'
import {Button, Popover, Selection, MenuTrigger, Menu, MenuItem} from 'react-aria-components';
import { ExpandMore, ExpandLess, CheckBox, CheckBoxOutlineBlank } from '@mui/icons-material';
import { MenuItemProps } from '@mui/material/MenuItem';
import { FormattedMessage } from 'react-intl';
import { buttonVariants } from '@/components/ui/button-variants';
import { cn } from '@/lib/utils';
export interface DropdownOption { 
  id: string
  name: string
}
interface FilterDropdownProps {
  titleId: string
  label: string
  options: DropdownOption[]
  selected: Selection 
  onSelectionChange: (keys: Selection) => void
}


const DropdownOption = (props: MenuItemProps & {option: DropdownOption}) => {
  const {id, option} = props
  return (
    <MenuItem 
      id={id}
      textValue={option.name}
      className={"flex items-center gap-x-2 px-[16px] pb-[8px] outline-none hover:bg-font-links-hover"}
    >
      
      {({isSelected}) => (
        <>
          <p className='flex-1 whitespace-nowrap'>{option.name}</p>
          {isSelected ? 
            <CheckBox style={{height: "18px", width: "18px"}}/> :
            <CheckBoxOutlineBlank style={{height: "18px", width: "18px"}}/> 
          }
        </>
      )}
    </MenuItem>
  )
}


const FilterDropdown = ({ titleId, label, options, selected, onSelectionChange  }: FilterDropdownProps) => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);


  return (

        <MenuTrigger onOpenChange={setMenuOpen}>
          <Button
            aria-label={label}
            className={cn(
              buttonVariants({ variant: "secondary", size: "sm" }),
              "bg-clip-padding gap-x-2 cursor-default outline-none",
              menuOpen && "rounded-b-none",
            )}
          >

            {/* Stack the title with invisible copies of every option name so the
                button (and the menu, which matches its width) is always wide
                enough for the longest option in the current language. */}
            <span className="grid text-left">
              <span className="[grid-area:1/1]">
                <FormattedMessage id={titleId} />
              </span>
              {options.map((opt) => (
                <span
                  key={opt.id}
                  aria-hidden="true"
                  className="[grid-area:1/1] invisible whitespace-nowrap"
                >
                  {opt.name}
                </span>
              ))}
            </span>
            <span className='bg-background-dark w-[.5px] h-[24px]'/>
            <span aria-hidden="true">
              {menuOpen ? 
                <ExpandLess style={{ fontSize: 24, color: 'var(--color-font-dark)' }} />
              :
                <ExpandMore style={{ fontSize: 24, color: 'var(--color-font-dark)' }} />
              }
              
            </span>
          </Button>
          <Popover 
            placement='bottom start'
            offset={0}
            containerPadding={0}
            shouldFlip={false}
            className="w-[var(--trigger-width)] bg-ui-gray rounded-b-[8px] outline-none "
          >
            <Menu 
              selectionMode='multiple'
              selectedKeys={selected}
              onSelectionChange={onSelectionChange}
              className="w-full outline-none "
            >
              {options.map(opt => (
                  <DropdownOption option={opt} key={opt.id}/>
                ))}
            </Menu>
          </Popover>
        </MenuTrigger>

  )

}

export default FilterDropdown
