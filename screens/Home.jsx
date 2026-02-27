import MaterialIcons from "@react-native-vector-icons/material-icons";
import React, { useState } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Alert, Avatar, Button, Checkbox, COLORS, Dialog, Divider, Dropdown, Inline, Input, Rate, Slider, Switch, Table, Text, Toggle } from "ripal-ui";

const Home = ({navigation, route}) => {
    const [isCheckboxActive, setCheckboxActive] = useState(false);
    const [isDialogVisible, setDialogVisible] = useState(false);

    const [name, setName] = useState('');
    const [hideInput, setHideInput] = useState(false);
    const [rating, setRating] = useState(1);
    const [sliderVal, setSliderVal] = useState(30);

    const [user, setUser] = useState(null);
    const users = [
        { id: 1, name: "John", email: "john@email.com"},
        { id: 3, name: "Mark", email: "mark@email.com"},
        { id: 4, name: "Jane", email: "jane@email.com"},
        { id: 5, name: "Jessica", email: "jessica@email.com"},
    ]

    return (
        <React.Fragment>
            <ScrollView contentContainerStyle={styles.container}>
                <Text size={28} color={COLORS.slate[800]} style={{fontWeight: '700'}}>RipalUI 2.0</Text>
                <View /><View />

                <Text size={20} color={COLORS.slate[800]} style={{fontWeight: '700'}}>Alert</Text>
                <Alert
                    color={COLORS.green[500]}
                    title="Your data has been submitted"
                    body={'This could take up to 24 hours'}
                    icon={
                        <MaterialIcons name="check" color={'#fff'} size={20} />
                    }
                />
                <Alert
                    color={COLORS.primary[500]}
                    title="Payment Sent!"
                    icon={
                        <MaterialIcons name="wallet" color={'#fff'} size={20} />
                    }
                />

                <View /><View />
                <Text size={20} color={COLORS.slate[800]} style={{fontWeight: '700'}}>Avatar</Text>
                <Avatar
                    images={'https://fastly.picsum.photos/id/11/2500/1667.jpg?hmac=xxjFJtAPgshYkysU_aqx2sZir-kIOjNR9vx0te7GycQ'}
                />
                <Avatar
                    images={[
                        'https://fastly.picsum.photos/id/11/2500/1667.jpg?hmac=xxjFJtAPgshYkysU_aqx2sZir-kIOjNR9vx0te7GycQ',
                        'https://fastly.picsum.photos/id/9/5000/3269.jpg?hmac=cZKbaLeduq7rNB8X-bigYO8bvPIWtT-mh8GRXtU3vPc',
                        'https://fastly.picsum.photos/id/17/2500/1667.jpg?hmac=HD-JrnNUZjFiP2UZQvWcKrgLoC_pc_ouUSWv8kHsJJY',
                        'https://fastly.picsum.photos/id/28/4928/3264.jpg?hmac=GnYF-RnBUg44PFfU5pcw_Qs0ReOyStdnZ8MtQWJqTfA',
                        'https://fastly.picsum.photos/id/27/3264/1836.jpg?hmac=p3BVIgKKQpHhfGRRCbsi2MCAzw8mWBCayBsKxxtWO8g'
                    ]}
                />

                <View /><View />
                <Text size={20} color={COLORS.slate[800]} style={{fontWeight: '700'}}>Button</Text>
                <Inline gap={10}>
                    <Button>Click Me</Button>
                    <Button accent="secondary">Click Me</Button>
                    <Button accent="tertiary">Click Me</Button>
                </Inline>
                <Button full>Click Me</Button>

                <View /><View />
                <Inline>
                    <Text size={20} color={COLORS.slate[800]} style={{fontWeight: '700', flexGrow: 1}}>Checkbox</Text>
                    <Checkbox active={isCheckboxActive} setActive={setCheckboxActive} />
                </Inline>

                <View /><View />
                <Inline>
                    <Text size={20} color={COLORS.slate[800]} style={{fontWeight: '700', flexGrow: 1}}>Dialog</Text>
                    <Button onPress={() => setDialogVisible(!isDialogVisible)}>Show Dialog</Button>
                </Inline>

                <Dialog visible={isDialogVisible} setVisible={setDialogVisible}>
                    <Dialog.Title>Dialog Title</Dialog.Title>
                    <Dialog.Body>
                        <Text>Hello world</Text>
                    </Dialog.Body>
                    <Dialog.Actions>
                        <Button onPress={() => setDialogVisible(false)}>Close</Button>
                    </Dialog.Actions>
                </Dialog>

                <View /><View />
                <Text size={20} color={COLORS.slate[800]} style={{fontWeight: '700'}}>Divider</Text>

                <View style={{ gap: 40}}>
                    <Divider label={'Content Divider'} />
                    <Divider label={'Content Divider'} labelPosition="left" />
                    <Divider label={'Content Divider'} labelPosition="right" />
                </View>

                <View /><View />
                <Text size={20} color={COLORS.slate[800]} style={{fontWeight: '700'}}>Dropdown</Text>

                <Dropdown
                    label="Select a User"
                    options={users}
                    value={user}
                    onChange={data => {
                        setUser(data);
                    }}
                    objectKey={'name'}
                />

                <View /><View />
                <Text size={20} color={COLORS.slate[800]} style={{fontWeight: '700'}}>Inline</Text>

                <Inline>
                    <Text style={{flexGrow: 1}}>Inline</Text>
                    <Text style={{flexGrow: 1}}>Text</Text>
                </Inline>

                <View /><View />
                <Text size={20} color={COLORS.slate[800]} style={{fontWeight: '700'}}>Input</Text>

                <Input label="Nama" secureTextEntry={hideInput} value={name} onChangeText={e => setName(e)} right={
                    <TouchableOpacity onPress={() => setHideInput(!hideInput)}>
                        <Text>{hideInput ? 'Show' : 'Hide'}</Text>
                    </TouchableOpacity>
                } />

                <View /><View />
                <Text size={20} color={COLORS.slate[800]} style={{fontWeight: '700'}}>Rate</Text>
                <Rate
                    rating={rating} setRating={setRating}
                />

                <View /><View />
                <Inline>
                    <Text size={20} color={COLORS.slate[800]} style={{fontWeight: '700', flexGrow: 1}}>Dialog</Text>
                    <Switch
                        active={isCheckboxActive} setActive={setCheckboxActive}
                    />
                </Inline>

                <View /><View />
                <Text size={20} color={COLORS.slate[800]} style={{fontWeight: '700'}}>Table</Text>

                <Table colsWidth={[30, 80, 130, 200]}>
                    <Table.Row isHeader>
                        {
                            Object.keys(users[0]).map((col, c) => (
                                <Table.Cell index={c} key={c}>{col}</Table.Cell>
                            ))
                        }
                    </Table.Row>
                    { users.map((usr, u) => (
                        <Table.Row key={u}>
                            {
                                Object.keys(users[0]).map((col, c) => (
                                    <Table.Cell index={c} key={c}>{usr[col].toString()}</Table.Cell>
                                ))
                            }
                        </Table.Row>
                    ))}
                </Table>

                <View /><View />
                <Text size={20} color={COLORS.slate[800]} style={{fontWeight: '700'}}>Toggle</Text>

                <Toggle
                    options={users}
                    value={user} setValue={setUser}
                    objectKey={'name'}
                />

                <View /><View />

            </ScrollView>
        </React.Fragment>
    )
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
        paddingTop: 70,
        backgroundColor: '#fff',
        gap: 15,
    }
})

export default Home;