import { memo } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import {
    DrawerActionTrigger,
    DrawerBackdrop,
    DrawerBody,
    DrawerCloseTrigger,
    DrawerContent,
    DrawerFooter,
    DrawerHeader,
    DrawerRoot,
    DrawerTitle,
    DrawerTrigger
} from "@/components/ui/drawer";
import { Button, VStack, Separator, Text, HStack } from "@chakra-ui/react";
import { IoIosSettings } from "react-icons/io";
import { Blockquote } from "@chakra-ui/react";
import { Switch } from "@chakra-ui/react";


const SettingsDrawer = memo(({ user, onChange, onSave }) => {
    return (
        <>
            <DrawerRoot >
                <DrawerBackdrop />
                <DrawerTrigger px={0} asChild>
                    <Button variant={"ghost"} size={{ base: "md", sm: "md" }} >
                        <IoIosSettings />
                    </Button>
                </DrawerTrigger>
                <DrawerContent>
                    <DrawerHeader>
                        <DrawerTitle>Settings</DrawerTitle>
                    </DrawerHeader>
                    <DrawerBody>
                        <VStack gap={"5"} alignItems={"left"}>
                            <Separator />
                            <Text fontWeight={"bold"}>
                                A
                            </Text>
                            <Switch.Root>
                                <Switch.HiddenInput />
                                <Switch.Label>Label</Switch.Label>
                                <Switch.Control>
                                    <Switch.Thumb />
                                </Switch.Control>
                            </Switch.Root>

                            <Separator />
                            <Text fontWeight={"bold"}>
                                Notes Spotlight
                            </Text>
                            <Blockquote.Root>
                                <Blockquote.Content>
                                    Select which notes should be included in the Notes Spotlight based on their rating.
                                </Blockquote.Content>
                            </Blockquote.Root>

                            {user?.settings?.spotlight && (
                                <HStack gap="5">
                                    {["1", "2", "3", "4", "5"].map((value) => (
                                        <Checkbox
                                            key={value}
                                            checked={user.settings.spotlight.includes(value)}
                                            onClick={() => onChange({ key: "spotlight", value })}
                                        >
                                            {value}
                                        </Checkbox>
                                    ))}
                                </HStack>
                            )}

                            <Separator />
                            <Text fontWeight={"bold"}>
                                Setting 3
                            </Text>
                            <Blockquote.Root>
                                <Blockquote.Content>
                                    Select
                                </Blockquote.Content>
                            </Blockquote.Root>

                        </VStack>
                    </DrawerBody>
                    <DrawerFooter>
                        <DrawerActionTrigger asChild>
                            <Button variant="outline" >Cancel</Button>
                        </DrawerActionTrigger>

                        <DrawerActionTrigger asChild>
                            <Button onClick={onSave}>Save</Button>
                        </DrawerActionTrigger>
                    </DrawerFooter>
                    <DrawerCloseTrigger />
                </DrawerContent>
            </DrawerRoot>
        </>
    );
});

export default SettingsDrawer